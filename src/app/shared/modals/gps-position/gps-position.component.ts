import {
  ChangeDetectorRef,Component,Input,OnInit,Output,} from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Utilities } from '../../services/utilities.service';
import {icon,LatLng,latLng,Layer,Marker,marker,tileLayer,} from 'leaflet';

@Component({
  selector: 'app-gps-position',
  templateUrl: './gps-position.component.html',
  styleUrls: ['./gps-position.component.scss'],
})
export class GpsPositionComponent implements OnInit {
  @Input() title: string = '';
  @Input() onlyView: Boolean = false;
  @Input() coordonneesToShow: string = '';
  @Input() markerIconPath: any = null;

  public map: any;
  public markersLayer: Layer[] = [];
  public coordonneesGPS: string = '';

  private latitude: any | undefined;
  private longitude: any | undefined;
  private newMarker: Marker = null as any;

  constructor(public _activeModal: NgbActiveModal, private _util: Utilities) {}

  ngOnInit(): void {
    if (
      this.onlyView &&
      !this._util.isNullOrEmpty(this.coordonneesToShow)
    ) {
      this.latitude = this.coordonneesToShow.split(', ')[0];
      this.longitude = this.coordonneesToShow.split(', ')[1];

      (this.options.zoom = 16),
        (this.options.center = latLng(this.latitude, this.longitude));
    } else if (
      !this.onlyView &&
      !this._util.isNullOrEmpty(this.coordonneesToShow)
    ) {
      this.latitude = this.coordonneesToShow.split(', ')[0];
      this.longitude = this.coordonneesToShow.split(', ')[1];
      (this.options.zoom = 13),
      (this.options.center = latLng(this.latitude, this.longitude));
    }
  }

  streetMaps = tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });

  options = {
    layers: [this.streetMaps],
    zoom: 13,
    center: latLng(12.373036, -1.527615),
  };

  /** refresh MAP */
  refreshMap() {
    if (this.map) {
      this.map.invalidateSize();
    }
  }

  /** Navigate to a position on clic */
  onMapReady(map: L.Map) {
    this.refreshMap();

    if (
      this.onlyView &&
      !this._util.isNullOrEmpty(this.coordonneesToShow)
    ) {
      // For only display marker
      const newMarker = marker([this.latitude, this.longitude], {
        icon: icon({
          iconSize: [25, 50],
          iconAnchor: [12, 50],
          // iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
          iconUrl: this.markerIconPath
            ? this.markerIconPath
            : 'assets/leaflet/marker-icon.png',
          shadowUrl: 'assets/leaflet/marker-shadow.png',
        }),
      }).addTo(map);
    } else if (
      !this.onlyView &&
      !this._util.isNullOrEmpty(this.coordonneesToShow)
    ) {
      // For change marker position
      // add marker to map

      this.newMarker = marker([this.latitude, this.longitude], {
        draggable: true,
        icon: icon({
          iconSize: [25, 50],
          iconAnchor: [12, 50],
          // iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
          iconUrl: this.markerIconPath
            ? this.markerIconPath
            : 'assets/leaflet/marker-icon.png',
          shadowUrl: 'assets/leaflet/marker-shadow.png',
        }),
      }).addTo(map).on('dragend', (event : any) => {
        const marker = event.target;
        const position = marker.getLatLng();
        marker.setLatLng(new LatLng(position.lat, position.lng), {
          draggable: 'true',
        });
        map.panTo(new LatLng(position.lat, position.lng));
        // Update coordonneesGPS
        this.coordonneesGPS = `${(
          Math.round(position.lat * 1000000) / 1000000
        ).toString()}, ${(
          Math.round(position.lng * 1000000) / 1000000
        ).toString()}`;
      });;

      // map config
      map.on('click', (eventMouse: L.LeafletMouseEvent) => {
        let _lat = eventMouse.latlng.lat;
        let _lng = eventMouse.latlng.lng;
        if (this.newMarker != null) {
          map.removeLayer(this.newMarker);
        }
        this.newMarker = marker([_lat, _lng], {
          draggable: true,
          icon: icon({
            iconSize: [25, 50],
            iconAnchor: [12, 50],
            // iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
            iconUrl: this.markerIconPath
              ? this.markerIconPath
              : 'assets/leaflet/marker-icon.png',
            shadowUrl: 'assets/leaflet/marker-shadow.png',
          }),
        })
          .addTo(map)
          .on('dragend', (event : any) => {
            const marker = event.target;
            const position = marker.getLatLng();
            marker.setLatLng(new LatLng(position.lat, position.lng), {
              draggable: 'true',
            });
            map.panTo(new LatLng(position.lat, position.lng));
            this.coordonneesGPS = `${(
              Math.round(_lat * 1000000) / 1000000
            ).toString()}, ${(
              Math.round(_lng * 1000000) / 1000000
            ).toString()}`;
          });
          map.panTo(new LatLng(_lat, _lng));

        this.coordonneesGPS = `${(
          Math.round(_lat * 1000000) / 1000000
        ).toString()}, ${(Math.round(_lng * 1000000) / 1000000).toString()}`;
      });

    } else {
      // For add new position
      map.on('click', (eventMouse: L.LeafletMouseEvent) => {
        let _lat = eventMouse.latlng.lat;
        let _lng = eventMouse.latlng.lng;

        // delete old marker
        if (this.newMarker != null) {
          map.removeLayer(this.newMarker);
        }
        // add marker to map
        this.newMarker = marker([_lat, _lng], {
          draggable: true,
          icon: icon({
            iconSize: [25, 50],
            iconAnchor: [12, 50],
            // iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
            iconUrl: this.markerIconPath
              ? this.markerIconPath
              : 'assets/leaflet/marker-icon.png',
            shadowUrl: 'assets/leaflet/marker-shadow.png',
          }),
        })
          .addTo(map)
          .on('dragend', (event : any) => {
            const marker = event.target;
            const position = marker.getLatLng();
            marker.setLatLng(new LatLng(position.lat, position.lng), {
              draggable: 'true',
            });
            map.panTo(new LatLng(position.lat, position.lng));
            // Update coordonneesGPS
            _lat = this.newMarker.getLatLng().lat;
            _lng = this.newMarker.getLatLng().lng;
            this.coordonneesGPS = `${(
              Math.round(_lat * 1000000) / 1000000
            ).toString()}, ${(
              Math.round(_lng * 1000000) / 1000000
            ).toString()}`;
          });
          map.panTo(new LatLng(_lat, _lng));
        this.coordonneesGPS = `${(
          Math.round(_lat * 1000000) / 1000000
        ).toString()}, ${(Math.round(_lng * 1000000) / 1000000).toString()}`;
      });
    }
  }

  submit() {
    this._activeModal.close(this.coordonneesGPS);
  }
}
