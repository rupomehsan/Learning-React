import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./assets/css/App.css";
import { ROUTES } from "./constants";


// Lazy load components for better performance
const Home = lazy(() => import("./components/Home"));
const VirtualDOM = lazy(() => import("./components/VirtualDOM"));
const ReactComponent = lazy(() => import("./components/Component"));
const StateCompoent = lazy(() => import("./components/State"));
const EventHandlingComponent = lazy(() => import("./components/EventHandlingComponent"));
const CompositionVsInheritance = lazy(() => import("./components/CompositionVsInheritance"));
const HigherOrderComponents = lazy(() => import("./components/HOC/HigherOrderComponents"));
const ReactRenderProps = lazy(() => import("./components/ReactRenderProps"));
const ReactContextAPI = lazy(() => import("./components/ReactContextAPI"));
const ReactHooks = lazy(() => import("./components/ReactHooks"));
const ReduxToolkit = lazy(() => import("./components/ReduxToolKit/Main"));

// Loading component
const LoadingSpinner: React.FC = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '50vh',
    fontSize: '18px',
    color: '#007bff'
  }}>
    Loading...
  </div>
);

const App: React.FC = () => {
  return (
    
      <Router>
        <div className="App">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path={ROUTES.HOME} element={<Home />} />
              <Route path={ROUTES.VIRTUAL_DOM} element={<VirtualDOM />} />
              <Route path={ROUTES.REACT_COMPONENTS} element={<ReactComponent />} />
              <Route path={ROUTES.REACT_STATE} element={<StateCompoent />} />
              <Route path={ROUTES.EVENT_HANDLING} element={<EventHandlingComponent />} />
              <Route path={ROUTES.COMPOSITION_VS_INHERITANCE} element={<CompositionVsInheritance />} />
              <Route path={ROUTES.HIGHER_ORDER_COMPONENTS} element={<HigherOrderComponents />} />
              <Route path={ROUTES.RENDER_PROPS} element={<ReactRenderProps />} />
              <Route path={ROUTES.CONTEXT_API} element={<ReactContextAPI />} />
              <Route path={ROUTES.HOOKS} element={<ReactHooks />} />
              <Route path={ROUTES.REDUX_TOOLKIT} element={<ReduxToolkit />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    
  );
};

export default App;
