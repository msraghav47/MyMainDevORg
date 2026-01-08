import { LightningElement, wire, api } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import caseid from '@salesforce/messageChannel/publishcaseid__c';

export default class Testcase extends LightningElement {
    @api recordId;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.publishRecordId();
    }

    publishRecordId() {
        publish(this.messageContext, caseid, { Id: this.recordId });
    }

}