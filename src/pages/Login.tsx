import React, { use } from 'react';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonButton, useIonRouter } from '@ionic/react';

const login: React.FC = () => {
    const navigation = useIonRouter();

    const dologin = () => {
        navigation.push('/app' , 'forward', 'replace');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons>    
                    </IonButtons>
                    <IonMenuButton> </IonMenuButton>
                    <IonTitle>TEMPLATE</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <IonButton expand="full" onClick={dologin}>
                    Login
                </IonButton>
            </IonContent>
        </IonPage>

    );
};

export default TEMPLATE;