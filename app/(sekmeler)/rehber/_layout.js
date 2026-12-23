// Bu dosya Rehber sekmesinin kendi sayfa yığınını (Stack) kurar.
// En altta Rehber (index.js) durur; listeden açılan senaryo (senaryo/[id].js) onun üstüne açılır.
// Böylece geri ok Rehber'e döner ve Acil Durum sekmesinin geçmişi bozulmaz.

import { Stack } from 'expo-router';
import { renkler } from '../../../araclar/tema';

// Bir senaryo doğrudan açılsa bile altında Rehber dursun; geri ok Rehber'e dönsün
export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RehberDuzeni() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: renkler.arkaPlan },
      }}
    />
  );
}
