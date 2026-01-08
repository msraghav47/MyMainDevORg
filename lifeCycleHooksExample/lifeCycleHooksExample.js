import { LightningElement, track } from 'lwc';
import fetchAllAcc from '@salesforce/apex/AccountTriggerHandler.fetchAllAcc';

export default class LifeCycleHooksExample extends LightningElement {
    @track accList = [];
    @track isLoading = false;
    @track isData = false;
    constructor()
    {
        super();
    }
    connectedCallback() {
        this.isLoading = true;
        setTimeout(this.fetchAccounts(),2000);
    }
    fetchAccounts()
    {
        fetchAllAcc()
        .then(result =>
        {
            if(result!=null && result.length>0)
            {
                for(var i=0;i<result.length;i++)
                {
                    this.accList = [...this.accList, {value: result[i].Id , label: result[i].Name}];
                }
            }
            this.isLoading = false;
            this.isData = true;
        });
    }
}