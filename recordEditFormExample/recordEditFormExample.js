import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';
export default class RecordEditFormExample extends NavigationMixin(LightningElement) {
    @api recordId;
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
    handleSuccess(event)
    {
        this.showToast('Success !', 'Record edited successfully, ID: ' + event.detail.id, 'success');
        this.navigateToAccountPage(event.detail.id);
    }
}