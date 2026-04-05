import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  public formError: string='';
  submitted = false;

  credentials= {
    name: '',
    password: ''
  }

  constructor(
    private router: Router,
    private authenticationService: Authentication
  ){}

  ngOnInit(): void{

  }

  public onLoginSubmit(): void {
    this.formError = '';
    if (!this.credentials.name || !this.credentials.password){
          this.formError = 'All fields are required, please try again';
          this.router.navigateByUrl('#'); // Return to login page
        } else {
          this.doLogin();
        }
  }

  private doLogin(): void {
    let newUser = {
      username: this.credentials.name,
    } as User;

    //console.log('LoginComponent::doLogin');
    //console.log(this.credentials);

    this.authenticationService.login(newUser,
      this.credentials.password);

    if (this.authenticationService.isLoggedIn()){
      //console.log('Router::Direct');
      this.router.navigate(['']);
    } else {
      var timer = setTimeout(() => {
        if(this.authenticationService.isLoggedIn()){
          //console.log('Router::Pause');
          this.router.navigate(['']);
        }},3000);
    }
  }
}
