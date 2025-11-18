import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register-user',
  templateUrl: './register-user.component.html',
  styleUrls: ['./register-user.component.css']
})
export class RegisterUserComponent implements OnInit {

  user: any = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phoneNumber: '+91-9876543210',
    image: 'https://via.placeholder.com/150',
    location: '',
    ip: '',
    deviceName: '',
    mapUrl: ''   // 👈 added map URL
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getIpAddress();
    this.getLocation();
    this.getDeviceInfo();
  }

  // Get Public IP using API
  getIpAddress() {
    this.http.get<any>('https://api.ipify.org?format=json')
      .subscribe(data => {
        this.user.ip = data.ip;
      });
  }


  // Get Geolocation from browser + Google Maps URL
getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        this.user.location = `Lat: ${lat}, Lng: ${lng}`;
        this.user.mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
      

      },
      (error) => {
        console.error('Error getting location', error);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            this.user.location = 'User denied the request for Geolocation.';
            break;
          case error.POSITION_UNAVAILABLE:
            this.user.location = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            this.user.location = 'The request to get user location timed out.';
            break;
          default:
            this.user.location = 'An unknown error occurred.';
            break;
        }
        this.user.mapUrl = '';
      },
      {
        enableHighAccuracy: true, // ✅ more precise (uses GPS if available)
        timeout: 10000,           // 10 sec max wait
        maximumAge: 0             // don’t use cached location
      }
    );
  } else {
    this.user.location = 'Geolocation is not supported by this browser.';
    this.user.mapUrl = '';
  }
}


  // Get Device Info (via userAgent)
  getDeviceInfo() {
    this.user.deviceName = navigator.userAgent;
  }

}
