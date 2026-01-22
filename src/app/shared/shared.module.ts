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
import { RouterModule } from '@angular/router';
import { CreateReclamationComponent } from './modals/create-reclamation/create-reclamation.component';
import {MatDialogModule} from "@angular/material/dialog";
import { SpeRadiusLogsComponent } from './modals/spe-radius-logs/spe-radius-logs.component';
import { SpeDeconnexionComponent } from './modals/spe-deconnexion/spe-deconnexion.component';
import { SpeAccountingComponent } from './modals/spe-accounting/spe-accounting.component';
import { UploadFileComponent } from './modals/upload-file/upload-file.component';
import { UploadMaterielFileComponent } from './modals/upload-materiel-file/upload-materiel-file.component';
import { ReassignTaskBlComponent } from './modals/reassign-task-bl/reassign-task-bl.component';
import { ReassignTaskComponent } from './modals/reassign-task/reassign-task.component';
import { InsertMaterielComponent } from './modals/insert-materiel/insert-materiel.component';
import { SpeRegularisationComponent } from './modals/spe-regularisation/spe-regularisation.component';
import { SpeRadiusPasswordComponent } from './modals/spe-radius-password/spe-radius-password.component';
import { SpeMessageriePasswordComponent } from './modals/spe-messagerie-password/spe-messagerie-password.component';
import { SpeMessagerieTestComponent } from './modals/spe-messagerie-test/spe-messagerie-test.component';
import { SpeHeureNegativeComponent } from './modals/spe-heure-negative/spe-heure-negative.component';
import { verificationNdComponent } from './modals/verification-nd/verification-nd.component';
import { TypeDeploiementWorkcaseComponent } from './modals/type-deploiement-workcase/type-deploiement-workcase.component';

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
    CreateReclamationComponent,
    SpeRadiusLogsComponent,
    SpeDeconnexionComponent,
    SpeAccountingComponent,
    UploadFileComponent,
    UploadMaterielFileComponent,
    ReassignTaskBlComponent,
    ReassignTaskComponent,
    InsertMaterielComponent,
    SpeRegularisationComponent,
    SpeRadiusPasswordComponent,
    SpeMessageriePasswordComponent,
    SpeMessagerieTestComponent,
    SpeHeureNegativeComponent,
    SpeDeconnexionComponent,
    SpeAccountingComponent,
    verificationNdComponent,
    TypeDeploiementWorkcaseComponent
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
    MatDialogModule,
    // NgxMaskModule.forRoot(maskConfig),
    // NgWizardModule.forRoot(ngWizardConfig)
  ],
  
  providers: [WizardSteps],
  exports: [TableComponent, DateTimePickerComponent, DropzoneComponent, verificationNdComponent],
})
export class SharedModule {}
