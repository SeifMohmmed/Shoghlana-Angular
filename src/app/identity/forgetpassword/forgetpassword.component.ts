import { Component, OnInit } from '@angular/core';
import { IdentityService } from '../identity.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpErrorResponse } from '@angular/common/http';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-forgetpassword',
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.scss',
})
export class ForgetpasswordComponent implements OnInit {
  email: string;
  password: string;
  confirmPassword: string;
  token: string;
  showEmailSent: boolean = false;
  isSubmitting: boolean = false;
  validationErrors: any = {};

  constructor(
    private identityService: IdentityService,
    private matSnackBar: MatSnackBar,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params) => {
      this.token = params['token'];
      console.log('Token from URL:', this.token);
    });
  }

  forgetPassword() {
    this.isSubmitting = true;

    this.identityService.forgetPassword(this.email).subscribe({
      next: (res) => {
        console.log(res.isSuccess);

        Swal.fire(res.message);
        this.token = res.token;
        console.log('Token is : ', this.token);
        this.showEmailSent = res.isSuccess;
        this.isSubmitting = false;
      },
      error: (error: HttpErrorResponse) => {
        console.log('Resonse from Error: ', error);
        Swal.fire('Error!', error.message, 'warning');
        this.showEmailSent = true;
        this.isSubmitting = false;
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }

  resetPassword(resetForm: NgForm) {
    if (resetForm.invalid) {
      return;
    }
    if (!this.token) {
      Swal.fire(
        'خطأ',
        'لم يتم العثور على رمز إعادة تعيين كلمة المرور. الرجاء المحاولة مجدداً.',
        'warning'
      );
      return;
    }
    const resetFormData = {
      token: this.token,
      password: this.password,
      confirmPassword: this.confirmPassword,
    };

    this.isSubmitting = true;

    this.identityService.resetPassword(resetFormData).subscribe({
      next: (res) => {
        console.log(res.isSuccess);
        console.log('response from next: ', res);
        Swal.fire('تم تغيير كلمة السر بنجاح');

        this.showEmailSent = res.isSuccess;
        this.isSubmitting = false;

        if (res.isSuccess) {
          this.router.navigateByUrl('/account/login');
        }
      },
      error: (error: HttpErrorResponse) => {
        console.log('response from error:', error);
        this.validationErrors = error.error.errors || {};
        Swal.fire('حاول مجددا', 'خطا', 'warning');

        this.isSubmitting = false;
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }

  getPasswordError() {
    if (this.validationErrors.Password) {
      return this.validationErrors.Password.join(', ');
    }
    return '';
  }

  getConfirmPasswordError() {
    if (this.validationErrors.ConfirmPassword) {
      return this.validationErrors.ConfirmPassword.join(', ');
    }
    return '';
  }

  getTokenError() {
    if (this.validationErrors.Token) {
      return this.validationErrors.Token.join(', ');
    }
    return '';
  }
}
