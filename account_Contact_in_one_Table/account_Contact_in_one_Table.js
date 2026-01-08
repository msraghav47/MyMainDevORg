import { LightningElement, track} from 'lwc';
import fetchAccountswithContacts from '@salesforce/apex/AccountContactInOneLine.fetchAccountswithContacts';
export default class Account_Contact_in_one_Table extends LightningElement {
    @track accountList = [];

    connectedCallback(){
        fetchAccountswithContacts().then(response => {
            this.accountList = response;
        })
    }
}