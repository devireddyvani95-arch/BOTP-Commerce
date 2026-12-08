import { LightningElement, track } from 'lwc';
import switchAccount from '@salesforce/apex/AccountSwitcherControllerV2.switchAccount';

export default class AccountSwitcher extends LightningElement {

    @track selectedAccount;

    // Commerce Buyer Contact Id
    contactId = '003NS00002Rwv29YAB';

    accountOptions = [
        {
            label: 'ABC India',
            value: '001NS000030b1TqYAI'
        },
        {
            label: 'US Buyer Account',
            value: '001NS000033IUqnYAG'
        },
        {
            label: 'Euro Buyer Account',
            value: '001NS000033HT0sYAG'
        }
    ];

    connectedCallback() {

        console.log('================================');
        console.log('ACCOUNT SWITCHER LOADED');
        console.log('CONTACT ID =', this.contactId);
        console.log('================================');

    }

    handleChange(event) {

        this.selectedAccount = event.detail.value;

        console.log('--------------------------------');
        console.log('SELECTED ACCOUNT = ', this.selectedAccount);
        console.log('CONTACT ID = ', this.contactId);
        console.log('--------------------------------');

        switchAccount({
            contactId: this.contactId,
            accountId: this.selectedAccount
        })
        .then(result => {

            console.log('✅ ACCOUNT UPDATED SUCCESSFULLY');
            console.log('RESULT = ', result);

            alert(
                'Account switched successfully'
            );

        })
        .catch(error => {

            console.error(
                'FULL ERROR = ',
                JSON.stringify(error)
            );

            console.error(
                'ERROR BODY = ',
                JSON.stringify(error.body)
            );

            console.error(
                'ERROR MESSAGE = ',
                error?.body?.message
            );

            alert(
                JSON.stringify(error)
            );

        });
    }
}