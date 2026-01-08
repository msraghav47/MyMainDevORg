import { LightningElement, api } from 'lwc';
import insertCon from '@salesforce/apex/ContactTriggerHandler.insertCon';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateContactComponent extends LightningElement {
    FName;
    LName;
    Eml;
    Phone;
    @api recordId;
    handleCancel()
    {
        this.FName = "";
        this.LName = "";
        this.Eml = "";
        this.Phone = "";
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
        if(this.LName == null || this.LName === "")
        {
            this.showToast('Error', 'Last Name can not be null', 'error');
        }
        else
        {
            console.log("save clicked");
            console.log(this.LName);
            insertCon({d: this.recordId, fn: this.FName, ln: this.LName, em: this.Eml, ph: this.Phone})
            .then(result => {
                this.handleCancel();
                this.showToast('Success', 'Contact created successfully! ID: ' + result, 'success');
            })
            .catch(error => {
                console.log(error);
                this.showToast('Error', 'Error creating Contact: ' + error.body.message, 'error');
            });
        }
    }
}