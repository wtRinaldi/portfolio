---
title: "Vue vs React"
date: '2025-04-17'
description: 'How Vue''s v-model compares to React''s controlled inputs, and why the difference adds up in a large app.'
type: 'code'
img: '/vue_vs_react.svg'
---

::ContentH1
Vue vs React
::

::SubTitle
Just one of the reasons that I prefer Vue over React
::

::Paragraph
Front-end developers often find themselves in the position of choosing technologies for their projects.
If you're making this decision, consider this advantage that Vue offers.
::

::ContentH2
One-way binding vs Two-way binding
::

::Paragraph
While React is often labeled as employing one-way binding and Vue as using two-way binding, this oversimplification doesn't fully capture the distinction.
Both frameworks primarily use one-way data flow. Vue’s `v-model` is syntactic sugar for a pattern involving props and events, making two-way binding easier to implement. React encourages unidirectional flow but allows two-way behavior through handlers and state lifting.
::

::ContentH2
Vue's v-model
::

::Paragraph
Vue's `v-model` provides shorthand for data binding, simplifying code compared to React's approach of manually handling input events.
::

::ContentH2
Example of Data Flow in Vue Components
::

::Paragraph
Consider a parent component that owns a piece of state and passes it to a child input component. The child needs to read the value and update it.
::

::CodeBlock
```vue
// Vue Parent.vue
<template>
    <VueChild v-model="data" />
</template>

<script setup>
  import { ref } from 'vue'

  const data = ref('')
</script>
```
::

::CodeDescription
Vue `v-model` on a component (two-way binding)
::

::CodeBlock
```vue
// Vue Child.vue
<template>
    <input v-model="model" />
</template>

<script setup>
  const model = defineModel()
</script>
```
::

::CodeDescription
Since Vue 3.4, `defineModel()` gives the child a ref that reads the parent's value and emits updates when it changes.
::

::CodeBlock
```vue
// Vue without shorthand Parent.vue
<template>
    <VueChild
      :modelValue="data"
      @update:modelValue="setData"
    />
</template>

<script setup>
  import { ref } from 'vue'

  const data = ref('')

  function setData(val) {
    data.value = val
  }
</script>
```
::

::CodeDescription
What `v-model` expands to in Vue 3: a `modelValue` prop and an `update:modelValue` event. (In Vue 2 it was `value` and `input`.)
::

::ContentH2
Comparing to React
::

::Paragraph
In React, achieving similar functionality requires the value and the setter to be passed separately, with explicit event handling in the child.
::

::CodeBlock
```jsx
// React Parent.jsx
import { useState } from 'react';
import ReactChild from './ReactChild';

function ReactParent() {
  const [data, setData] = useState('');

  return (
    <div>
      <ReactChild 
        data={data} 
        setData={setData}
      />
    </div>
  );
}
```
::

::CodeBlock
```jsx
// React Child.jsx
function ReactChild({ data, setData }) {
  return (
    <input
      value={data}
      onChange={(e) => setData(e.target.value)}
    />
  );
}
```
::

::CodeDescription
Notice that instead of a single `v-model` carrying both the value and the update, both must be passed and wired up explicitly.
I could do exactly the same thing in Vue by binding `:modelValue` and `@update:modelValue` by hand.
Underneath, both frameworks follow the same one-way data flow. Vue just packages the pattern into a single directive.
::

::ContentH2
Conclusion
::

::Paragraph
Yes, this is a small amount of code for a single instance, but repeat this pattern hundreds of times in a large app and it becomes clear that Vue has the more graceful approach.
While both Vue and React have their merits, Vue's simplicity and built-in features like `v-model` make it an appealing choice for new projects or when refactoring existing ones.
::

::Paragraph
Let me know if you found this content insightful. Feel free to reach out to me with any questions on :LinkedinLink.
::
