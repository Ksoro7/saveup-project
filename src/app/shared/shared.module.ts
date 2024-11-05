import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbdSortableHeader } from './sortable.directive';
import { TableComponent } from './components/table/table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CreateWorkcaseComponent } from './modals/create-workcase/create-workcase.component';
import { DetailsWorkcaseComponent } from './modals/details-workcase/details-workcase.component';
 import { NgWizardModule, NgWizardConfig, THEME } from 'ng-wizard';
 import { SebNgWizardModule, WizardSteps } from '@sebgroup/ng-wizard';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { IConfig } from 'ngx-mask';
import { GpsPositionComponent } from './modals/gps-position/gps-position.component';
import { AttachDocumentComponent } from './modals/attach-document/attach-document.component';
import { DropzoneComponent } from './components/dropzone/dropzone.component';
import { AttributionRessourceComponent } from './modals/attribution-ressource/attribution-ressource.component';
import { DateTimePickerComponent } from './components/date-time-picker/date-time-picker.component';
import { CreateWorkcaseActivationComponent } from './modals/create-workcase-activation/create-workcase-activation.component';
import { CreateWorkcaseCourrierComponent } from './modals/create-workcase-courrier/create-workcase-courrier.component';
import { ViewNumeroComponent } from './modals/view-numero/view-numero.component';
import { CreateWorkcaseMnemoniqueComponent } from './modals/create-workcase-mnemonique/create-workcase-mnemonique.component';
import { CreateWorkcaseMfczebraComponent } from './modals/create-workcase-mfczebra/create-workcase-mfczebra.component';
import { CreateWorkcaseIntegrationComponent } from './modals/create-workcase-integration/create-workcase-integration.component';
import { CreateWorkcaseChangeFormuleComponent } from './modals/create-workcase-change-formule/create-workcase-change-formule.component';
import { CreateWorkcasePortabiliteB2bComponent } from './modals/create-workcase-portabilite-b2b/create-workcase-portabilite-b2b.component';
import { CreateWorkcasePortabiliteB2cComponent } from './modals/create-workcase-portabilite-b2c/create-workcase-portabilite-b2c.component';
import { InformationSimComponent } from './modals/information-sim/information-sim.component';
import { CreatePriseInteretComponent } from './modals/create-prise-interet/create-prise-interet.component';
import { RouterModule } from '@angular/router';
import { CreateReclamationComponent } from './modals/create-reclamation/create-reclamation.component';
import {MatDialogModule} from "@angular/material/dialog";
import { SpeRadiusLogsComponent } from './modals/spe-radius-logs/spe-radius-logs.component';
import { SpeDeconnexionComponent } from './modals/spe-deconnexion/spe-deconnexion.component';
import { SpeAccountingComponent } from './modals/spe-accounting/spe-accounting.component';

const ngWizardConfig: NgWizardConfig = {
  theme: THEME.default,
};

const maskConfig: Partial<IConfig> = {
  validation: false,
};

@NgModule({
  declarations: [
    NgbdSortableHeader,
    TableComponent,
    CreateWorkcaseComponent,
    DetailsWorkcaseComponent,
    GpsPositionComponent,
    AttachDocumentComponent,
    DropzoneComponent,
    AttributionRessourceComponent,
    DateTimePickerComponent,
    CreateWorkcaseActivationComponent,
    CreateWorkcaseCourrierComponent,
    ViewNumeroComponent,
    CreateWorkcaseMnemoniqueComponent,
    CreateWorkcaseMfczebraComponent,
    CreateWorkcaseIntegrationComponent,
    CreateWorkcaseChangeFormuleComponent,
    CreateWorkcasePortabiliteB2bComponent,
    CreateWorkcasePortabiliteB2cComponent,
    InformationSimComponent,
    CreatePriseInteretComponent,
    CreateReclamationComponent,
    SpeRadiusLogsComponent,
    SpeDeconnexionComponent,
    SpeAccountingComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgbModule,
    RouterModule,
    ReactiveFormsModule,
    NgSelectModule,
    LeafletModule,
    NgxDropzoneModule,
    SebNgWizardModule.forRoot(),
    MatDialogModule
    // NgxMaskModule.forRoot(maskConfig),
    // NgWizardModule.forRoot(ngWizardConfig)
  ],
  
  providers: [WizardSteps],
  exports: [TableComponent, DateTimePickerComponent, DropzoneComponent, CreateWorkcaseActivationComponent],
})
export class SharedModule {}
