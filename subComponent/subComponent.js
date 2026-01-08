import { LightningElement,wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import counting_channel from '@salesforce/messageChannel/counterUpdate__c';

export default class SubComponent extends LightningElement {
    value = 0;
    subscription = null;

    @wire(MessageContext)
    messageContext;

    connectedCallback()
    {
        this.subscribeToMessageChannel();
    }

    subscribeToMessageChannel()
    {
        this.subscription = subscribe(this.messageContext, counting_channel, (message) => {
            this.handleMessage(message);
        });
    }

    handleMessage(message)
    {
        if(message.Operator == 'add')
        {
            this.value = this.value + message.Constant;
        }
        else if(message.Operator == 'subtract')
        {
            this.value = this.value - message.Constant;
        }
        else
        {
            this.value = this.value * message.Constant;
        }
    }
}