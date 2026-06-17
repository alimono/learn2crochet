import { IonContent, IonHeader, IonPage, IonSearchbar, IonTitle, IonToolbar, IonSpinner, IonText, IonItem, IonLabel, IonList } from '@ionic/react';
import { searchPatterns } from '../services/ravelryService';
import { useState, useEffect } from 'react';
import { RavelryPattern } from '../types/ravelry';

const Home: React.FC = () => {

  const [query, setQuery] = useState<string>("");
  const [patterns, setPatterns] = useState<RavelryPattern[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setPatterns([]);
      return;
    }

    const timeout = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await searchPatterns(query);
        setPatterns(data.patterns || []);
      } catch (err) {
        setError(`Something went wrong. Please try again. ${err}`);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  },  [query]);

  return (
    <IonPage id="home-page">
      <IonHeader>
        <IonToolbar>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonSearchbar value={query} onIonInput={(e) => setQuery(e.target.value ?? "")} placeholder='Search patterns...' />

        {loading && <IonSpinner />}
        {error && <IonText className='search-error'>{error}</IonText>}

        <IonList>
          {patterns.map((pattern) => (
            <IonItem key={pattern.id}>
              <IonLabel>{pattern.name}</IonLabel>
              <IonLabel>{pattern.designer?.name}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;
