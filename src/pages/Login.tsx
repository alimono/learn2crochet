import { IonPage, IonHeader, IonTitle, IonInput, IonButton, IonToolbar, IonContent, IonText, IonList, IonItem, IonIcon, IonLabel, IonRouterLink } from '@ionic/react';
import { cutOutline } from 'ionicons/icons';
import '../styles/styles.css';

const LoginPage = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Login</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className='ion-padding' scrollY={false}>
                <div className='login-container'>
                    <div className='login-logo'>
                        <IonIcon icon={cutOutline}/>
                    </div>
                    <IonLabel className='login-heading'>
                    Sign in to use <strong>learn2crochet</strong>
                    </IonLabel>
                    <div className='login-form'>
                        <IonInput type='email' label='Email Address' labelPlacement='stacked' fill='outline'/>
                        <IonInput type='password' label='Password' labelPlacement='stacked' fill='outline' />
                    </div>
                    <IonButton expand='block' className='login-button'>Sign in</IonButton>
                    <IonText>
                        New here? <IonRouterLink routerLink='/signup'>Create an Account</IonRouterLink>
                    </IonText>
                </div>
            </IonContent>
        </IonPage>
    )
}

export default LoginPage;