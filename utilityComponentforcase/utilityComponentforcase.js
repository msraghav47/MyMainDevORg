import { LightningElement, api, wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import caseid from '@salesforce/messageChannel/publishcaseid__c';
export default class CaseEditForm extends LightningElement {
    @api recordId; // Record ID of the Case


    handleSuccess(event) {
        const evt = new ShowToastEvent({
            title: 'Success',
            message: 'Case record has been updated successfully.',
            variant: 'success',
        });
        this.dispatchEvent(evt);
    }
    
    handleError(event) {
        const evt = new ShowToastEvent({
            title: 'Error',
            message: 'An error occurred while saving the record.',
            variant: 'error',
        });
        this.dispatchEvent(evt);
    }

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToRecordId();
    }

    subscribeToRecordId() {
        subscribe(this.messageContext, caseid, (message) => {
            this.recordId = message.Id;
        });
    }
    
}