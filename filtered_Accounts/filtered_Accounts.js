import { LightningElement, track, wire } from 'lwc';
import fetchContacts from '@salesforce/apex/ContactTriggerHandler.fetchContacts';
const columns = [
    { label: 'First Name', fieldName: 'FirstName' ,type:'text'},
    { label: 'Last Name', fieldName: 'LastName' ,type:'text'},
    { label: 'Email', fieldName: 'Email', type:'text'}
];

export default class Filtered_Accounts extends LightningElement {
    @track FName = "";
    @track LName = "";
    @track Email = "";
    @track TotalAcc = 10;
    @track conList;
    Columns = columns;
    handleFName(event)
    {
        this.FName = '\'%' + event.target.value  + '%\'';
    }
    handleLName(event)
    {
        this.LName = '\'%' + event.target.value  + '%\'';
    }
    handleEml(event)
    {
        this.Email = event.target.value;
    }
    handleTn(event)
    {
        this.TotalAcc = event.target.value;
    }
    handleSearch()
    {
        console.log(this.FName);
        console.log(this.LName);
        console.log(this.Email);
        console.log(this.TotalAcc);
        fetchContacts({fname: this.FName, lname: this.LName, eml: this.Email, tn: this.TotalAcc})
        .then(result => {
            this.conList = result;
        })
    }
}