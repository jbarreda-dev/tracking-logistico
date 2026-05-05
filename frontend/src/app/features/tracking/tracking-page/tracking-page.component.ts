import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { TrackingService } from '../../../core/services/tracking.service';
import { TrackingResponse } from '../../../core/models/tracking.model';

@Component({
  selector: 'app-tracking-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tracking-page.component.html',
  styleUrl: './tracking-page.component.scss',
})
export class TrackingPageComponent {
  trackingResult: TrackingResponse | null = null;
  errorMessage = '';
  isLoading = false;
  trackingForm: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly trackingService: TrackingService,
  ) {
    this.trackingForm = this.fb.group({
      guide: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-Z0-9-]+$/),
        ],
      ],
    });
  }

  searchTracking(): void {
    this.errorMessage = '';
    this.trackingResult = null;

    if (this.trackingForm.invalid) {
      this.trackingForm.markAllAsTouched();
      return;
    }

    const guide = this.trackingForm.value.guide?.trim().toUpperCase();

    if (!guide) {
      return;
    }

    this.isLoading = true;

    this.trackingService.getTrackingByGuide(guide).subscribe({
      next: (response) => {
        this.trackingResult = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage =
          error?.error?.message || 'Ocurrió un error al consultar la guía';

        this.isLoading = false;
      },
    });
  }

  get guideControl() {
    return this.trackingForm.get('guide');
  }
}