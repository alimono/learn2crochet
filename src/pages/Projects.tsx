import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardSubtitle } from '@ionic/react';
import ClassicGrannySquare from '../assets/classic-granny-square.svg?react';

const Projects = () => {
    return (
    <IonPage id="projects-page">
      <IonHeader>
        <IonToolbar>
          <IonTitle>Projects</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Classic Granny Square</IonCardSubtitle>
            <ClassicGrannySquare className="classic-square"/>
          </IonCardHeader>
        </IonCard>
      </IonContent>
    </IonPage>
    );
};

export default Projects;