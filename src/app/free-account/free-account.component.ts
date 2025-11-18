import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-free-account',
  templateUrl: './free-account.component.html',
  styleUrls: ['./free-account.component.css']
})
export class FreeAccountComponent implements OnInit {

  form!: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';

  // Password toggle states
  showPassword = false;
  showConfirmPassword = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],

        // ✅ Phone: only numbers, must be exactly 10 digits
        phone: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],

        organization: ['', Validators.required],
        role: ['', Validators.required],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required]
      },
      { validators: this.passwordMatchValidator }
    );
  }

  // ✅ Password Match Validator
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { mismatch: true };
    }
    return null;
  }

  // ✅ Getter for form controls
  get f() {
    return this.form.controls;
  }

  // ✅ Check if passwords mismatch (helper for HTML)
  get passwordMismatch(): boolean {
    return this.form.errors?.['mismatch'] ?? false;
  }

  // ✅ Submit handler
  onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.form.invalid) {
      if (this.passwordMismatch) {
        this.errorMessage = '❌ Passwords do not match.';
      } else {
        this.errorMessage = '⚠️ Please fill all required fields correctly.';
      }
      return;
    }

    const formData = this.form.value;
    console.log('Form submitted:', formData);

    // Simulate API success
    this.successMessage = '🎉 Account created successfully!';
    this.form.reset();
    this.submitted = false;
  }

  // ✅ Restrict phone input to numbers only
  allowOnlyNumbers(event: KeyboardEvent): void {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }

  // ✅ Toggle password visibility
  togglePassword(field: 'password' | 'confirm'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }
}
