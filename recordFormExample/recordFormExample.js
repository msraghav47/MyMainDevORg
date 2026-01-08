import { LightningElement, api } from 'lwc';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import REVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import RATING_FIELD from '@salesforce/schema/Account.Rating';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RecordFormExample extends NavigationMixin(LightningElement) {
    @api recordId;
    fields = [NAME_FIELD, REVENUE_FIELD, INDUSTRY_FIELD, PHONE_FIELD,RATING_FIELD];
    showToast(title, message, variant) {
        const toastEvent = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        this.dispatchEvent(toastEvent);
    }
    navigateToAccountPage(id)
    {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: id,
                objectApiName: 'Account',
                actionName: 'view'
            }
        });
    }
    successHandle(event)
    {
        this.showToast('Success !', 'Record edited successfully, ID: ' + event.detail.id, 'success');
        //this.navigateToAccountPage(event.detail.id);
    }
}