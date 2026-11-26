import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-view-certificate',
  imports: [RouterLink],
  templateUrl: './view-certificate.html',
  styleUrl: './view-certificate.css',
})
export class ViewCertificate implements OnInit {
  certificateUrl: SafeResourceUrl | null = null;

  private allowedCertificates = [
    'ccna-introduction-to-networks.pdf',
    'oop-certificate.pdf',
    'sem-certificate.pdf',
    'live-streaming-certificate.pdf',
    'shopee-certificate.pdf',
    'payment-gateway-certificate.pdf',
    'whatsapp-business-certificate.pdf',
    'mobile-application-certificate.pdf',
    'tiktok-certificate.pdf',
  ];

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    const certificate = this.route.snapshot.queryParamMap.get('file');

    if (certificate && this.allowedCertificates.includes(certificate)) {
      this.certificateUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        '/certificates/' + certificate,
      );
    }
  }
}
