import { LightningElement, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import counting_channel from '@salesforce/messageChannel/counterUpdate__c';
export default class PubComponent extends LightningElement {

    @wire(MessageContext)
    messageContext;

    handlesubtract()
    {
        const payload = {
            Operator:"subtract",
            Constant:1
        }
        publish(this.messageContext, counting_channel, payload);
    }

    handleadd()
    {
        const payload = {
            Operator:"add",
            Constant:1
        }
        publish(this.messageContext, counting_channel, payload);
    }

    handlemultilpy()
    {
        const payload = {
            Operator:"multiply",
            Constant:2
        }
        publish(this.messageContext, counting_channel, payload);
    }
}