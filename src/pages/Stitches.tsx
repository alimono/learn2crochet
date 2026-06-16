import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardSubtitle, IonIcon } from '@ionic/react';
import chainIcon from '../assets/icons/chain1-icon.svg';
import slipIcon from '../assets/icons/slip1-icon.svg';
import singleIcon from '../assets/icons/single1-icon.svg';
import halfDoubleIcon from '../assets/icons/half-double1-icon.svg'; 
import doubleIcon from '../assets/icons/double1-icon.svg';
import trebleIcon from '../assets/icons/treble1-icon.svg';

const Stitches = () => {
    return (
    <IonPage id="stitches-page">
      <IonHeader>
        <IonToolbar>
          <IonTitle>Stitches</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Chain</IonCardSubtitle>
            <IonIcon icon={chainIcon} className='stitch-icon'/>
          </IonCardHeader>
        </IonCard>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Slip</IonCardSubtitle>
            <IonIcon icon={slipIcon} className='stitch-icon'/>
          </IonCardHeader>
        </IonCard>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Single</IonCardSubtitle>
            <IonIcon icon ={singleIcon} className='stitch-icon'/>
          </IonCardHeader>
        </IonCard>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Half Double</IonCardSubtitle>
            <IonIcon icon={halfDoubleIcon} className='stitch-icon'/>
          </IonCardHeader>
        </IonCard>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Double</IonCardSubtitle>
            <IonIcon icon={doubleIcon} className='stitch-icon'/>
          </IonCardHeader>
        </IonCard>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Treble</IonCardSubtitle>
            <IonIcon icon={trebleIcon} className='stitch-icon'/>
          </IonCardHeader>
        </IonCard>
      </IonContent>
    </IonPage>
    );
};

export default Stitches;