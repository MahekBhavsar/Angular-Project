import { Component, signal } from '@angular/core';
import { SIGNAL } from '@angular/core/primitives/signals';
import { FormsModule } from '@angular/forms';
import { single } from 'rxjs';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected Msg = "PLEASE ENTER THE DETAILS PROPERLY ";
  protected imgurl = "img/logo.jpg";
  protected username = '';
  protected useremail = '';
  protected usermessage = '';
  protected NAME =signal('CHECK BEFORE SUBMITING THE DETAILS');
}
