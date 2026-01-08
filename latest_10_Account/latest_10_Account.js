import { LightningElement, track, wire} from 'lwc';

import latestAccount from '@salesforce/apex/AccountTriggerHandler.latestAccount';
const columns = [
    { label: 'Name', fieldName: 'Name' ,type:'text'},
    { label: 'ID', fieldName: 'Id', type:'text'}
];

export default class Latest_10_Account extends LightningElement {
    @track latAcc;
    accList;
    @track error;
    Columns = columns;

    @wire(latestAccount)
    Accounts(result)
    {  
        if(result.data)
        {
            this.accList = result.data;
            this.latAcc = result.data;
            //this.latAcc[1] = this.latAcc[0];
            //console.log(this.latAcc);
            //this.accList[0].Name = 'test Ayush';
            //console.log(this.accList[0]);
            this.error = undefined;
        }
        if(result.error)
            this.error = result.error;
    }
    updateob(event)
    {
        this.latAcc[0].Name = 'update name';
        //this.accList[1].Name = 'update name';
        //console.log(this.accList[1]);
       const updateobj = {...this.accList[1], Name : 'update name'};
       this.accList = [...this.accList.slice(0,1), updateobj, ...this.accList.slice(2)];
    }
}