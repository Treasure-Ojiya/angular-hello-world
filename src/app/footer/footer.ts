import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { C } from '@angular/cdk/keycodes';
import { Userdata } from '../services/userdata';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  persons: any[]; // Initialize as array (better than `any`)
  clients: any;

  constructor(private userDataService: Userdata, private userLog: Userdata) {
    this.persons = this.userDataService.users(); // Assign data
    console.log(this.persons); // Verify data structure

    this.userLog.clienteles().subscribe((info) => {
      console.log(info);
      this.clients = info;
    });
  }
}
