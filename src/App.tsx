import RiveFile from '@/assets/rive/cargoflow.riv';
import * as RiveReact from '@rive-app/react-canvas';
import { useEffect, useRef } from 'react';
import { cityMarkers, trucksData } from './data';
const { Layout, Alignment, Fit, useViewModel, useViewModelInstance, useViewModelInstanceList, EventType, useViewModelInstanceTrigger } = RiveReact

const { useRive } = RiveReact;

function App() {
  const { rive, RiveComponent } = useRive({
    src: RiveFile,
    autoplay: true,
    artboard: 'Main',
    autoBind: false,
    stateMachines: ['State Machine 1'],
    layout: new Layout({
      fit: Fit.Layout,
      alignment: Alignment.Center,
    })
  })

  const addedTruckMenuButtons = useRef<boolean>(false);
  const addedCityMarkers = useRef<boolean>(false);

  const mainVM = useViewModel(rive, { name: 'Main VM' });
  const mainVMI = useViewModelInstance(mainVM, { rive, useNew: true });

  const mapVMI = mainVMI?.viewModel('map');

  const truckMenuButtonVM = useViewModel(rive, { name: 'TruckMenuButton VM' });
  const truckMenuButtonVMI = useViewModelInstance(truckMenuButtonVM);
  const { addInstance: addTruckMenuButton } = useViewModelInstanceList('trucksList', mainVMI);

  function handlePathClick(index: number) {
    if (mainVMI?.string('to')) {
      mainVMI.string('to')!.value = trucksData[index].destination
    }
    if (mainVMI?.string('from')) {
      mainVMI.string('from')!.value = trucksData[index].from
    }
    if (mainVMI?.number('selectedTruck')) {
      mainVMI.number('selectedTruck')!.value = index
    }
    if (mainVMI?.string('currentLocation')) {
      mainVMI.string('currentLocation')!.value = trucksData[index].currentLocation
    }
    if (mainVMI?.string('distance')) {
      mainVMI.string('distance')!.value = trucksData[index].distance
    }
    if (mainVMI?.string('eta')) {
      mainVMI.string('eta')!.value = trucksData[index].eta
    }
    if (mainVMI?.number('fuelLevel')) {
      mainVMI.number('fuelLevel')!.value = trucksData[index].fuelLevel
    }
    if (mainVMI?.number('engineTemp')) {
      mainVMI.number('engineTemp')!.value = trucksData[index].engineTemp
    }
    if (mainVMI?.number('batteryLevel')) {
      mainVMI.number('batteryLevel')!.value = trucksData[index].batteryLevel
    }
    if (mainVMI?.string('load')) {
      mainVMI.string('load')!.value = trucksData[index].load
    }
    if (mainVMI?.number('routeProgress')) {
      mainVMI.number('routeProgress')!.value = trucksData[index].routeProgress
    }
    if (mainVMI?.enum('deliveryStatus2')) {
      mainVMI.enum('deliveryStatus2')!.value = trucksData[index].status
    }
  }

  useViewModelInstanceTrigger("pathClick1", mainVMI, {
    onTrigger: () => {
      handlePathClick(0)
    }
  })

  useViewModelInstanceTrigger("pathClick2", mainVMI, {
    onTrigger: () => {
      handlePathClick(1)
    }
  })

  useViewModelInstanceTrigger("pathClick3", mainVMI, {
    onTrigger: () => {
      handlePathClick(2)
    }
  })

  useViewModelInstanceTrigger("pathClick4", mainVMI, {
    onTrigger: () => {
      handlePathClick(3)
    }
  })

  useViewModelInstanceTrigger("pathClick5", mainVMI, {
    onTrigger: () => {
      handlePathClick(4)
    }
  })

  useViewModelInstanceTrigger("pathClick6", mainVMI, {
    onTrigger: () => {
      handlePathClick(5)
    }
  })

  useViewModelInstanceTrigger("pathClick7", mainVMI, {
    onTrigger: () => {
      handlePathClick(6)
    }
  })

  useViewModelInstanceTrigger("pathClick8", mainVMI, {
    onTrigger: () => {
      handlePathClick(7)
    }
  })

  useViewModelInstanceTrigger("pathClick9", mainVMI, {
    onTrigger: () => {
      handlePathClick(8)
    }
  })

  useViewModelInstanceTrigger("pathClick10", mainVMI, {
    onTrigger: () => {
      handlePathClick(9)
    }
  })



  useEffect(() => {
    if (!mapVMI || !truckMenuButtonVMI || !addTruckMenuButton || addedTruckMenuButtons.current) return;

    if (mainVMI?.string('to')) {
      mainVMI.string('to')!.value = '-'
    }
    if (mainVMI?.string('from')) {
      mainVMI.string('from')!.value = '-'
    }
    if (mainVMI?.number('selectedTruck')) {
      mainVMI.number('selectedTruck')!.value = -1
    }
    if (mainVMI?.string('currentLocation')) {
      mainVMI.string('currentLocation')!.value = '-'
    }
    if (mainVMI?.string('distance')) {
      mainVMI.string('distance')!.value = '-'
    }
    if (mainVMI?.string('eta')) {
      mainVMI.string('eta')!.value = '-'
    }
    if (mainVMI?.number('fuelLevel')) {
      mainVMI.number('fuelLevel')!.value = 0
    }
    if (mainVMI?.number('engineTemp')) {
      mainVMI.number('engineTemp')!.value = 0
    }
    if (mainVMI?.number('batteryLevel')) {
      mainVMI.number('batteryLevel')!.value = 0
    }
    if (mainVMI?.string('load')) {
      mainVMI.string('load')!.value = '-'
    }
    if (mainVMI?.number('routeProgress')) {
      mainVMI.number('routeProgress')!.value = 0
    }
    if (mainVMI?.enum('deliveryStatus2')) {
      mainVMI.enum('deliveryStatus2')!.value = 'All'
    }


    for (let i = 0; i < 10; i++) {
      const truckMenuButtonInstance = truckMenuButtonVM?.instance?.();
      if (!truckMenuButtonInstance) continue;
      if (truckMenuButtonInstance.string('to')) {
        truckMenuButtonInstance.string('to')!.value = trucksData[i].destination;
      }
      if (truckMenuButtonInstance.string('from')) {
        truckMenuButtonInstance.string('from')!.value = trucksData[i].from;
      }
      if (truckMenuButtonInstance.string('subMenuText')) {
        truckMenuButtonInstance.string('subMenuText')!.value = trucksData[i].registrationNumber;
      }
      if (truckMenuButtonInstance.number('routeProgress')) {
        truckMenuButtonInstance.number('routeProgress')!.value = trucksData[i].routeProgress;
      }
      if (truckMenuButtonInstance.enum('deliveryStatus')) {
        truckMenuButtonInstance.enum('deliveryStatus')!.value = trucksData[i].status;
      }
      if (truckMenuButtonInstance.string('eta')) {
        truckMenuButtonInstance.string('eta')!.value = trucksData[i].eta;
      }
      if (truckMenuButtonInstance.string('currentLocation')) {
        truckMenuButtonInstance.string('currentLocation')!.value = trucksData[i].currentLocation;
      }
      if (truckMenuButtonInstance.number('fuelLevel')) {
        truckMenuButtonInstance.number('fuelLevel')!.value = trucksData[i].fuelLevel;
      }
      if (truckMenuButtonInstance.number('engineTemp')) {
        truckMenuButtonInstance.number('engineTemp')!.value = trucksData[i].engineTemp;
      }
      if (truckMenuButtonInstance.number('batteryLevel')) {
        truckMenuButtonInstance.number('batteryLevel')!.value = trucksData[i].batteryLevel;
      }
      if (truckMenuButtonInstance.string('distance')) {
        truckMenuButtonInstance.string('distance')!.value = trucksData[i].distance;
      }
      if (truckMenuButtonInstance.string('load')) {
        truckMenuButtonInstance.string('load')!.value = trucksData[i].load;
      }
      addTruckMenuButton(truckMenuButtonInstance);
    }

    addedTruckMenuButtons.current = true;

  }, [mapVMI, truckMenuButtonVMI, addTruckMenuButton]);

  useEffect(() => {
    if (!mapVMI || addedCityMarkers.current) return;

    for (const [key, value] of Object.entries(cityMarkers)) {
      const cityMarkerVMI = mapVMI.viewModel(key);
      if (!cityMarkerVMI) continue;
      if (cityMarkerVMI.string('cityName')) {
        cityMarkerVMI.string('cityName')!.value = value;
      }
    }

    addedCityMarkers.current = true;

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
