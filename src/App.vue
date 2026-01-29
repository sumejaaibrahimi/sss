<script setup>
import { ref, onMounted, computed, watch } from 'vue'


const todos = ref([])
const name = ref('')

const input_content = ref('')
const input_category = ref(null)

const todos_asc = computed(() => todos.value.sort((a,b) =>{
	return a.createdAt - b.createdAt
}))

watch(name, (newVal) => {
	localStorage.setItem('name', newVal)
})

watch(todos, (newVal) => {
	localStorage.setItem('todos', JSON.stringify(newVal))
}, {
	deep: true
})

const addTodo = () => {
	if (input_content.value.trim() === '' || input_category.value === null) {
		return
	}

	todos.value.push({
		content: input_content.value,
		category: input_category.value,
		done: false,
		editable: false,
		createdAt: new Date().getTime()
	})
}

const removeTodo = (todo) => {
    todos.value = todos.value.filter((t) => t !== todo)
}
onMounted(() => {
    name.value = localStorage.getItem('name') || ''
    todos.value = JSON.parse(localStorage.getItem('todos')) || []
})
</script>

<template>
  <main class="app">
    <section class="greeting">
      <h2 class="title">
        What's up, <input type="text" id="name" placeholder="Name here" v-model="name">
      </h2>
    </section>
    <section class="create-todo">
      <h3>CREATE A TODO</h3>

      <form id="new-todo-form" @sumbit.prevent="addTodo">
        <h4>What's on your todo list</h4>
        <input 
        type="text"
        name="content"
        id="content"
        placeholder="e.g. make a video"
        v-model="input_content"/>
        
        <h4>Pick a category</h4>
        <div class="options">
           <label typeof="radio"
           "
           name="category"
           id="category1"
           value="busieness"
           v-model="input_category">
          
          
           <span class="bubble business"></span>
           <div>Business</div>
                </label>
                  
        <h4>Pick a category</h4>
        <div class="options">
           <label typeof="radio"
           name="category"
           id="category2"
           value="personal"
           v-model="input_category">
          
           <span class="bubble personal"></span>
           <div>Personal</div>
                </label>
                <input type="sumbit" value="Add todo">
                </form>
                    </section>
                    <section class="todo-list">
                      <h3>TODO LIST</h3>
                      <div> </div>
                    </section>
         
        </div>
 
  </main>
</template>