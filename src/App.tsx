import RiveFile from '@/assets/rive/cargoflow.riv';
import * as RiveReact from '@rive-app/react-canvas';
import { useEffect, useRef } from 'react';
const { Layout, Alignment, Fit } = RiveReact

const { useRive } = RiveReact;

function App() {
  const { rive, RiveComponent } = useRive({
    src: RiveFile,
    autoplay: true,
    artboard: 'Main',
    autoBind: true,
    stateMachines: ['State Machine 1'],
    layout: new Layout({
      fit: Fit.Layout,
      alignment: Alignment.Center,
    })
  })

  const mainVMI = rive?.viewModelInstance;

  const mapVMI = mainVMI?.viewModel('map');

  // Track direction for each route (true = increasing, false = decreasing)
  const directionsRef = useRef<{ [key: number]: boolean }>({});

  useEffect(() => {
    if (!mapVMI) return;

    const interval = setInterval(() => {
      for (let i = 1; i <= 10; i++) {
        const routeProgress = mapVMI.number(`routeProgress${i}`);
        if (!routeProgress) continue;

        // Initialize direction if not set
        if (directionsRef.current[i] === undefined) {
          directionsRef.current[i] = true;
        }

        const isIncreasing = directionsRef.current[i];

        if (isIncreasing) {
          if (routeProgress.value >= 100) {
            directionsRef.current[i] = false; // Start decreasing
            routeProgress.value = 100;
          } else {
            routeProgress.value += 1;
          }
        } else {
          if (routeProgress.value <= 0) {
            directionsRef.current[i] = true; // Start increasing
            routeProgress.value = 0;
          } else {
            routeProgress.value -= 1;
          }
        }
      }
    }, 500);

    return () => clearInterval(interval);

  }, [mapVMI]);





  return (
    <div className="w-full h-screen bg-slate-900">
      <div className="mx-auto max-w-[1920px] h-full flex flex-col">
        <div className="w-full flex-1">
          {rive === null && <div>Loading...</div>}
          <RiveComponent />
        </div>
      </div>
    </div>
  )
}

export default App
