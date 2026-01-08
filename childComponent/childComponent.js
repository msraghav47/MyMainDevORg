import { LightningElement } from 'lwc';

export default class ChildComponent extends LightningElement {

    handlesubtract()
    {
        this.dispatchEvent(new CustomEvent('subtract'));
    }

    handleadd()
    {
        this.dispatchEvent(new CustomEvent('add'));
    }

    handlemultilpy(event)
    {
        const byvalue = event.target.value;
        this.dispatchEvent(new CustomEvent('multiply', {
            detail : byvalue
        }));
    }
}