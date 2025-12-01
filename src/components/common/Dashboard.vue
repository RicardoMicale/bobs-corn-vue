<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, watch } from 'vue';
import { getClientID } from '../../lib/utils';
import { DEFAULT_CORN_AMOUNT } from '../../lib/constants';
import TotalCornSold from './TotalCornSold.vue';
import MyCornBought from './MyCornBought.vue';
import CornInStock from './CornInStock.vue';
import Button from './Button.vue';

const stockInfo = reactive<{ cornLeft: number }>({ cornLeft: 0 });
const clientInfo = reactive<{ when: number; ammount: number; message: string }>(
  {
    when: 0,
    ammount: 0,
    message: '',
  }
);
const cornBought = reactive<{ cornLeft: number }>({ cornLeft: 0 });

const fetchCornInfo = async () => {
  try {
    const res = await fetch('/stores/buy', {
      method: 'GET',
    });

    if (!res.ok) {
      return;
    }

    const data = await res.json();

    cornBought.cornLeft = data.cornLeft;
    stockInfo.cornLeft = DEFAULT_CORN_AMOUNT - data.cornLeft;
  } catch (err) {
    console.error(err);
  }
};

const fetchClientInfo = async () => {
  try {
    const clientId = getClientID();

    const res = await fetch('/stores/client', {
      method: 'GET',
      headers: { 'x-client-id': clientId },
    });

    const data = await res.json();

    if (!res.ok) {
      clientInfo.message = data.message;
      return;
    }

    clientInfo.ammount = data.ammount;
    clientInfo.when = data.when;
    clientInfo.message = data.message;
  } catch (err) {
    console.error(err);
  }
};

const buyCorn = async () => {
  try {
    const clientId = getClientID();

    const res = await fetch('/stores/buy', {
      method: 'POST',
      headers: { 'x-client-id': clientId },
    });

    const data = await res.json();

    if (!res.ok) {
      return;
    }

    cornBought.cornLeft = data.cornLeft;
  } catch (err) {
    console.error(err);
  }
};

onMounted(() => {
  fetchCornInfo();

  const interval = setInterval(fetchCornInfo, 5000);

  // clean up on unmount
  onUnmounted(() => {
    clearInterval(interval);
  });
});

watch(
  () => cornBought.cornLeft,
  () => {
    fetchClientInfo();
    fetchCornInfo();
  }
);

const totalCornSold = computed(() => cornBought.cornLeft);
const myCorn = computed(() => clientInfo.ammount);
const cornInStock = computed(
  () => DEFAULT_CORN_AMOUNT - (cornBought.cornLeft ?? 0)
);
const purchaseMessage = computed(() => clientInfo.message);
</script>

<template>
  <div className="space-y-16">
    <h1 className="font-bold text-2xl">Buy corn online. One per minute!</h1>
    <div className="grid gap-4 sm:grid-cols-2">
      <section className="space-y-4">
        <TotalCornSold :total="totalCornSold" />
        <MyCornBought :myCorn="myCorn" />
        <CornInStock :stock="cornInStock" />
      </section>
      <section>
        <Button
          title="Buy corn!"
          :action="buyCorn"
          :message="purchaseMessage"
        />
      </section>
    </div>
  </div>
</template>
