import { IonPage, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonSplitPane, IonMenu, IonRouterOutlet, IonMenuToggle, IonItem, IonLabel, IonIcon, IonButton } from '@ionic/react';
import Home from './Home';
import { Redirect, Route } from 'react-router';
import { homeOutline, logOutOutline } from 'ionicons/icons';



const TEMPLATE: React.FC = () => {
    return (
        <IonPage>
            <IonSplitPane contentId="main"  >
                <IonMenu contentId="main" >
                    <IonHeader>
                        <IonToolbar>
                            <IonTitle>
                                Menu
                            </IonTitle>
                        </IonToolbar>
                    </IonHeader>
                    <IonContent>
                       {path. map((item,index) => (
                            <IonMenuToggle key={index}>
                                <IonItem routerLink={item.url} routerDirection="forward">
                                    <IonIcon icon={item.icon} slot="start"></IonIcon>
                                        {item.name}
                                </IonItem>
                            </IonMenuToggle>
                        ))}
                        <IonButton routerLink="/" routerDirection="back" expand="full">
                        <IonIcon icon={logoutOutline} slot="start"></IonIcon>
                            Logout
                        </IonButton>
                    </IonContent>
                </IonMenu>
                <IonRouterOutlet id="main">
                    <Route exact path="/app/Home" component={Home}/>   
                    <Route exact path="/app">
                        <Redirect to="/app/Home" />
                    </Route>
                </IonRouterOutlet>
            </IonSplitPane>
            </IonPage>
    );
};

export default TEMPLATE;