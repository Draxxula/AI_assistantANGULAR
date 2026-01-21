import { Component } from '@angular/core';

import { AccountService } from '@app/_services';

@Component({ templateUrl: 'home.component.html' })
export class HomeComponent {
    account = this.accountService.accountValue;

     showChatbot = false;

    constructor(private accountService: AccountService) { }

     // Toggle chatbot visibility
//  toggleChatbot() {
  //  this.showChatbot = !this.showChatbot;
  //}
    
}

