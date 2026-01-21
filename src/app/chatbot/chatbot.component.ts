import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements AfterViewInit {
  @ViewChild('inputField') input!: ElementRef<HTMLInputElement>;
  chatContainer!: HTMLElement;
  typingIndicatorElem: HTMLElement | null = null;

  ngAfterViewInit() {
    this.chatContainer = document.getElementById('chat')!;
    this.input.nativeElement.focus();
  }

  addMessage(text: string, type: 'user' | 'bot') {
    const div = document.createElement('div');
    div.className = 'msg-wrapper';  // wrapper for flex alignment

    const msg = document.createElement('div');
    msg.className = 'msg ' + type;
    msg.textContent = text;

    div.appendChild(msg);
    this.chatContainer.appendChild(div);
    this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
  }

  showTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'msg-wrapper typing-wrapper';
  div.id = 'typing-indicator';

  const msg = document.createElement('div');
  msg.className = 'msg bot typing-bubble';
  msg.innerHTML = '<span></span><span></span><span></span>'; // Dots for animation

  div.appendChild(msg);
  this.chatContainer.appendChild(div);
  this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
  this.typingIndicatorElem = div;
  }

  removeTypingIndicator() {
    if (this.typingIndicatorElem) {
      this.typingIndicatorElem.remove();
      this.typingIndicatorElem = null;
    }
  }

  async send() {
    const text = this.input.nativeElement.value.trim();
    if (!text) return;

    this.addMessage(text, 'user');
    this.input.nativeElement.value = '';

    // 1. Show the typing dots
    this.showTypingIndicator();

    try {
      const token = localStorage.getItem('userToken');
      const response = await fetch('http://localhost:4000/chatbot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      this.removeTypingIndicator();

      const data = await response.json();
      if (response.ok) {
        this.addMessage(data.reply, 'bot');
      } else {
        this.addMessage('Error: ' + (data.message || 'Failed to respond'), 'bot');
      }

    } catch (err) {
      this.addMessage('Connection error. Is the server running?', 'bot');
      console.error(err);
    }
  }
}
