import { LightningElement, track, wire } from 'lwc';
import fetchAllAcc from '@salesforce/apex/AccountTriggerHandler.fetchAllAcc';
import getRelatedContacts from '@salesforce/apex/AccountTriggerHandler.getRelatedContacts';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

const columns = [
    { label: 'Last Name', fieldName: 'LastName' ,type:'text'},
    { label: 'First Name', fieldName: 'FirstName', type:'text'},
    { label: 'Account Name', fieldName: 'Email', type: 'text'}
];
export default class AccountList extends LightningElement {
    @track accId;
    @track items = [];
    @track conList;
    @track isData = false;
    @track isDataTable = false;
    @track isCustomTable = false;
    Columns = columns;
    @wire(fetchAllAcc)
    wiredAccount({error, data})
    {
        if(data)
        {
            for(let i=0; i<data.length; i++)
            {
                this.items = [...this.items ,{value: data[i].Id , label: data[i].Name}];
            }
        }
    }
    showToast(title, message, variant) {
        const toastEvent = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        this.dispatchEvent(toastEvent);
    }
    handleChange(event)
    {
        this.isData = false;
        this.isCustomTable = false;
        this.isDataTable = false;
        console.log('clicked select');
        console.log(this.accId);
        this.accId = event.detail.value;
        console.log(this.accId);
        getRelatedContacts({d: this.accId})
        .then(result=> {
            console.log(result);
            if(result!=null && result.length>0)
            {
                this.isData = true;
                this.conList = result;
            }
            else
            {
                this.isData = false;
                this.showToast('Sorry!', 'There is no contact related to this Account', 'warning');
            }
        })
    }
    handleDataTable()
    {
        this.isDataTable = true;
        this.isCustomTable = false;
    }
    handleCustomTable()
    {
        this.isCustomTable = true;
        this.isDataTable = false;
    }
}