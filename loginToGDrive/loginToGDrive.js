import { LightningElement } from 'lwc';

export default class LoginToGDrive extends LightningElement {
    handleLogin() {
        const clientId = '994170451381-g9eeciud5iiudhtvfoocjddcojd20sqk.apps.googleusercontent.com';
        const redirectUri = 'https://drive.google.com/drive/my-drive';
        const scope = 'https://www.googleapis.com/auth/drive';

        const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}`;

        // New tab me Google Drive login khulega
        window.open(oauthUrl, '_blank');
    }
}