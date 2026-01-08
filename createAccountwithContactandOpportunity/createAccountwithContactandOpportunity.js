import { LightningElement, wire, track } from 'lwc';
import getPickListValuesIntoList from '@salesforce/apex/AccountTriggerHandler.getPickListValuesIntoList';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import insertAccConOpp from '@salesforce/apex/AccountTriggerHandler.insertAccConOpp';
import { NavigationMixin } from 'lightning/navigation';
export default class CreateAccountwithContactandOpportunity extends NavigationMixin(LightningElement) {
    stageValue = [];
    accName='';
    accPhone='';
    accDesc='';
    FName='';
    LName='';
    Email='';
    oppName='';
    oppStage='';
    cdate=null;
    acc = {
        Name : '',
        Phone : '',
        Description : ''
    };
    con = {
        FirstName : '',
        LastName : '',
        Email : ''
    }
    opp = {
        Name : '',
        StageName : '',
        CloseDate :''
    };
    handleChange(event)
    {
        this[event.target.name] = event.target.value;
    }
    handleCancel()
    {
        this.accName='';
        this.accPhone='';
        this.accDesc='';
        this.FName='';
        this.LName='';
        this.Email='';
        this.oppName='';
        this.oppStage='';
        this.cdate=null;
    }
    @wire(getPickListValuesIntoList,{obName:'Opportunity', fldName:'StageName'})
    picklistvalues({error, data})
    {
        if(data)
        {
            console.log(data);
            for(var i=0;i<data.length;i++)
            {
                this.stageValue = [...this.stageValue ,{value: data[i] , label: data[i]}];
            }
        }
        if(error)
        {
            console.log('err'+error);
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
    navigateToAccountPage(recordid)
                {
                    this[NavigationMixin.Navigate]({
                        type: 'standard__recordPage',
                        attributes: {
                            recordId: recordid,
                            objectApiName: 'Account',
                            actionName: 'view'
                        }
                    });
                }
    handleSave()
    {
        if(this.accName!='' || this.accPhone!=''||this.accDesc!=''||this.Email!=''||this.FName!=''||this.LName!=''||this.oppName!=''||this.oppStage!=''||this.cdate!=null)
        {
            if(this.accName!='' || this.accPhone!='' || this.accDesc!='')
            {
                if(this.accName === '' || this.accName.trim() === '')
                {
                    this.showToast('Error', 'Account Name can not be null', 'error');
                    return;
                }
            }
            if(this.FName!='' || this.LName!='' || this.Email!='')
            {
                if(this.accName === '' || this.accName.trim() === '')
                    {
                        this.showToast('Warning', 'You can not create Contact or Opportunity without Account !', 'warning');
                        return;
                    }
                if(this.LName === '' || this.LName.trim() === '')
                {
                    this.showToast('Error', 'Last Name can not be blank', 'error');
                    return;
                }
            }
            if(this.oppName!='' || this.oppStage!='' || this.cdate!=null)
            {
                if(this.accName === '' || this.accName.trim() === '')
                {
                    this.showToast('Warning', 'You can not create Contact or Opportunity without Account !', 'warning');
                    return;
                }
                if(this.oppName === '' || this.oppName.trim() === '')
                {
                    this.showToast('Error', 'Opportunity Name can not be blank', 'error');
                    return;
                }
                if(this.oppStage === '')
                {
                    this.showToast('Error', 'Opportunity Stage Name can not be blank', 'error');
                    return;
                }
                if(this.cdate === null)
                {
                    this.showToast('Error', 'Opportunity Close Name can not be blank', 'error');
                    return;
                }
            }
        }
        else
        {
            this.showToast('Warning', 'Please Enter the Values !', 'warning');
            return;
        }
        this.acc = {
            Name : this.accName,
            Phone : this.accPhone,
            Description : this.accDesc
        }
        this.con = {
            FirstName : this.FName,
            LastName : this.LName,
            Email : this.Email
        }
        this.opp = {
            Name : this.oppName,
            StageName : this.oppStage,
            CloseDate : this.cdate
        }
        insertAccConOpp({ac : this.acc, co : this.con, op : this.opp})
        .then(result => {
            if(result!=null)
            {
                this.showToast('Success', 'Account created successfully! ID: ' + result, 'success');
                this.handleCancel();
                this.navigateToAccountPage(result);
            }
            else{
                this.showToast('Warning', 'Something Wrong !', 'warning');
            }
        })
        .catch(error => {
            this.showToast('Error', 'Error creating account: ' + error.body.message, 'error');
        });
    }

}