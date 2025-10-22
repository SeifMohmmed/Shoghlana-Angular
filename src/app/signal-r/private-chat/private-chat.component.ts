import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IndividualChatService } from '../individual-chat/individual-chat.service';

@Component({
  selector: 'app-private-chat',
  templateUrl: './private-chat.component.html',
  styleUrl: './private-chat.component.scss',
})
export class PrivateChatComponent implements OnInit, OnDestroy {
  @Input() toUser = '';

  constructor(
    public activeModal: NgbActiveModal,
    public individualChatService: IndividualChatService
  ) {}

  ngOnInit(): void {
    console.log('PrivateChatComponent initialized with toUser:', this.toUser);
  }

  ngOnDestroy(): void {
    console.log('PrivateChatComponent destroyed');
  }

  sendMessage(content: string) {
    this.individualChatService.sendPrivateMessage(this.toUser, content);
  }
}
