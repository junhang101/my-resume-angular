import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    const revealElements = this.elementRef.nativeElement.querySelectorAll('.reveal');

    revealElements.forEach((element: Element) => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  copyEmail(): void {
    navigator.clipboard.writeText('junhangyap101@gmail.com');
  }

  copyPhone(): void {
    navigator.clipboard.writeText('+60 16-898 7709');
  }
}
