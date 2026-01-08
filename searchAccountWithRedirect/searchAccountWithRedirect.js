import { LightningElement, track } from 'lwc';
import SearchAcc from '@salesforce/apex/AccountTriggerHandler.SearchAcc';
export default class SearchAccountWithRedirect extends LightningElement {
    columns = [
        {label: 'Id', fieldName: 'Id', type: 'text'},
        {label: 'Name', fieldName : 'link', type:'url',
            typeAttributes: {label: {fieldName :'Name'}, target: '_blank'}
        },
        {label:'Industry', fieldName: 'Industry', type : 'text'},
        {label : 'Phone', fieldName : 'Phone', type: 'text'}
    ]
    @track accName;
    isData = false;
    @track accList = {};
    handleChange(event)
    {
        this.accName = event.target.value;
        console.log(this.accName);
    }

    handleSearch()
    {
        console.log('called handle Search');
        this.isData = false;
        SearchAcc({str: this.accName})
        .then(result => {
            console.log(result);
            if(result!=null && result.length > 0)
            {
                this.isData = true;
                this.accList = result.map(account => ({...account, link:`/${account.Id}`}));
            }
        })
        .catch(error => {
            console.log(error);
            this.showToast('Error', 'Error creating Contact: ' + error.body.message, 'error');
        });
    }
    handleClick(event)
    {
        console.log(event.target.key);
    }
}