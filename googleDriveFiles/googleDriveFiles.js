import { LightningElement, track, wire } from 'lwc';
import getGoogleDriveFiles from '@salesforce/apex/NEWSAPICLASS.getGoogleDriveFiles';

export default class GoogleDriveFiles extends LightningElement {
    @track files = [];
    @track error;

    @wire(getGoogleDriveFiles)
    wiredFiles({ error, data }) {
        if (data) {
            this.files = data;
            console.log("check 1 : "+this.files);
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.files = undefined;
        }
    }
}