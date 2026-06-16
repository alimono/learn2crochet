import { IonPage, IonHeader, IonTitle, IonInput, IonButton, IonToolbar, IonContent, IonText, IonList, IonItem, IonIcon, IonLabel, IonRouterLink } from '@ionic/react';
import { cutOutline } from 'ionicons/icons';
import '../styles/styles.css';

const SignUpPage = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Sign Up</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className='ion-padding' scrollY={false}>
                <div className='signup-container'>
                    <div className='signup-logo'>
                        <IonIcon icon={cutOutline}/>
                    </div>
                    <IonLabel className='signup-heading'>
                        Sign up for <strong>learn2crochet</strong>
                    </IonLabel>
                    <div className='signup-form'>
                        <IonInput type='email' label='Email Address' labelPlacement='stacked' fill='outline'/>
                        <IonInput type='password' label='Password' labelPlacement='stacked' fill='outline'/>
                    </div>
                    <IonButton expand='block' className='signup-button'>Create Account</IonButton>
                </div>
            </IonContent>
        </IonPage>
    )
}

export default SignUpPage;