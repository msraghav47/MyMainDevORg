import { LightningElement } from 'lwc';
import insertAcc from '@salesforce/apex/AccountTriggerHandler.insertAcc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateAccountComponent extends LightningElement {
    accName;
    accPhone;
    accRev;
    accWeb;
    accId;
    handleCancel()
    {
        this.accName = "";
        this.accPhone = "";
        this.accRev = null;
        this.accWeb = "";
    }
    handleChange(event)
    {
        this[event.target.name] = event.target.value;
    }
    showToast(title, message, variant) {
        const toastEvent = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        this.dispatchEvent(toastEvent);
    }
    handleSave()
    {
        if(this.accName == null || this.accName === "")
        {
            this.showToast('Error', 'Account Name can not be null', 'error');
        }
        else
        {
            console.log("Save clicked");
            insertAcc({accn: this.accName, ph: this.accPhone, rev: this.accRev, wb: this.accWeb})
            .then(result => {
                this.handleCancel();
                this.showToast('Success', 'Account created successfully! ID: ' + result, 'success');
            })
            .catch(error => {
                this.showToast('Error', 'Error creating account: ' + error.body.message, 'error');
            });
        }
    }
}