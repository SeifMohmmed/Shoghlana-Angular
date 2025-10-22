import { Component, EventEmitter, NgZone, Output } from '@angular/core';
import { IndividualChatService } from './individual-chat.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PrivateChatComponent } from '../private-chat/private-chat.component';

@Component({
  selector: 'app-individual-chat',
  templateUrl: './individual-chat.component.html',
  styleUrl: './individual-chat.component.scss',
})
export class IndividualChatComponent {
  @Output() closeChatEmitter = new EventEmitter();

  constructor(
    public individualChatService: IndividualChatService,
    private ngZone: NgZone,
    private modalService: NgbModal
  ) {}

  backToHome() {
    this.closeChatEmitter.emit();
  }

  sendMessages(content: string) {
    this.individualChatService.sendMessage(content);
  }

  openPrivateChat(toUser: string) {
    const modalRef = this.modalService.open(PrivateChatComponent);
    modalRef.componentInstance.toUser = toUser;
  }
}
