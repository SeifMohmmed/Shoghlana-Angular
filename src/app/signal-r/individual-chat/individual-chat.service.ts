import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../../Shared/Models/User/User';
import { environment } from '../../../environments/environment.development';
import { Message } from '../../Shared/Models/Messages/Message';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PrivateChatComponent } from '../private-chat/private-chat.component';

@Injectable({
  providedIn: 'root',
})
export class IndividualChatService {
  baseURL = environment.baseURL;
  myName: User | undefined;
  onlineUsers: string[] = [];
  message: Message[] = [];
  privateMessage: Message[] = [];
  privateMessageIntial: boolean = false;
  private individualChatConnection?: HubConnection;
  private individualChatService: any;

  constructor(private http: HttpClient, private modalService: NgbModal) {}

  registerUser(user: User) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.baseURL + `chat/register-user`,
      JSON.stringify(user),
      { headers, responseType: 'text' }
    );
  }

  createChatConnection() {
    this.individualChatConnection = new HubConnectionBuilder()
      .withUrl('https://localhost:7029/IndividualChatHub')
      .withAutomaticReconnect()
      .build();

    this.individualChatConnection.start().catch((err) => console.log(err));

    this.individualChatConnection.on('UserConnected', () => {
      console.log('the server has called here');
      if (this.myName) {
        this.addUserConnectionId(this.myName);
      }
    });

    this.individualChatConnection.on('OnlineUsers', (OnlineUsers) => {
      this.onlineUsers = [...OnlineUsers];
    });
    this.individualChatConnection.on('NewMessage', (NewMessage: Message) => {
      this.message = [...this.message, NewMessage];
    });
    this.individualChatConnection.on(
      'openPrivateChat',
      (NewmMssage: Message) => {
        this.privateMessage = [...this.privateMessage, NewmMssage];
        this.privateMessageIntial = true;

        const modalRef = this.modalService.open(PrivateChatComponent);
        modalRef.componentInstance.toUser = NewmMssage.from;
      }
    );
    this.individualChatConnection.on(
      'NewPrivateMessage',
      (NewMessage: Message) => {
        this.privateMessage = [...this.privateMessage, NewMessage];
      }
    );
    this.individualChatConnection.on('ClosePrivateChat', () => {
      this.privateMessageIntial = false;
      this.privateMessage = [];
      this.modalService.dismissAll();
    });
  }

  stopChatConnection() {
    this.individualChatConnection?.stop().catch((err) => console.log(err));
  }

  async addUserConnectionId(name: User) {
    try {
      await this.individualChatConnection?.invoke(
        'AddUserConnectionId',
        name.name
      );
    } catch (error) {
      console.error('Error invoking AddUserConnectionId:', error);
    }
  }
  async sendMessage(content: string) {
    if (!this.myName) {
      throw new Error('User name is not set.');
    }
    const message: Message = {
      from: this.myName.name,
      content: content,
    };
    return this.individualChatConnection
      ?.invoke('ReceiveMessage', message)
      .catch((error) => console.log(error));
  }

  async sendPrivateMessage(to: string, content: string) {
    if (!this.myName) {
      throw new Error('Username is not set.');
    }
    const message: Message = {
      from: this.myName.name,
      to,
      content: content,
    };

    if (!this.privateMessageIntial) {
      this.privateMessageIntial = true;
      return this.individualChatConnection
        ?.invoke('createPrivateChat', message)
        .then(() => {
          this.privateMessage = [...this.privateMessage, message];
        })
        .catch((error) => console.log(error));
    }
  }

  async closePrivateChatMessage(otherUser: string) {
    try {
      await this.individualChatConnection?.invoke(
        'RemovePrivateChat',
        this.myName,
        otherUser
      );
    } catch (error) {
      console.error('Error invoking AddUserConnectionId:', error);
    }
  }
}
