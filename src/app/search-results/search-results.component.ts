import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-results',
  imports: [CommonModule],
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.css'
})
export class SearchResultsComponent {
  @Input() query: string = '';

  websites = [
    { title: 'Facebook', url: 'https://www.facebook.com', description: 'A social networking site to connect with friends, share photos, and join communities.' },
    { title: 'Twitter (X)', url: 'https://www.twitter.com', description: 'A platform for sharing short posts, trending topics, and following public conversations.' },
    { title: 'Instagram', url: 'https://www.instagram.com', description: 'Photo and video sharing platform with stories, reels, and live streaming.' },
    { title: 'LinkedIn', url: 'https://www.linkedin.com', description: 'Professional networking platform for jobs, resumes, and career development.' },
    { title: 'TikTok', url: 'https://www.tiktok.com', description: 'Short-form video platform known for viral challenges, memes, and creative content.' },
    { title: 'Snapchat', url: 'https://www.snapchat.com', description: 'Messaging app for sending disappearing photos, videos, and stories.' },
    { title: 'YouTube', url: 'https://www.youtube.com', description: 'Video-sharing platform for entertainment, education, music, and vlogs.' },
    { title: 'Pinterest', url: 'https://www.pinterest.com', description: 'Visual discovery site for inspiration, DIY, design, and lifestyle ideas.' },
    { title: 'Reddit', url: 'https://www.reddit.com', description: 'Community discussion site with subreddits covering thousands of topics.' },
    { title: 'WhatsApp', url: 'https://www.whatsapp.com', description: 'Messaging and calling app with end-to-end encryption for private chats.' }
  ];

  get filteredResults() {
    if (!this.query.trim()) return this.websites;
    return this.websites.filter(site =>
      site.title.toLowerCase().includes(this.query.toLowerCase()) ||
      site.description.toLowerCase().includes(this.query.toLowerCase())
    );
  }
}