export interface Food {
  id: number
  name: string
  price: number
  category: string
  available: boolean
}

export const foods: Food[] = [
  { id: 1, name: "Osh", price: 35000, category: "Milliy", available: true },
  { id: 2, name: "Shashlik", price: 45000, category: "Grill", available: true },
  { id: 3, name: "Lagman", price: 28000, category: "Milliy", available: false },
  { id: 4, name: "Pizza", price: 52000, category: "Fastfood", available: true },
  { id: 5, name: "Burger", price: 38000, category: "Fastfood", available: false },
  { id: 6, name: "Sho'rva", price: 22000, category: "Milliy", available: true },
  { id: 7, name: "Doner", price: 31000, category: "Grill", available: true },
]

export function showFoods(): Food[] {
  return foods
}

export function findAvailableFoods(): Food[] {
  return foods.filter((food) => food.available)
}

export function findFoodsByCategory(category: string): Food[] {
  return foods.filter((food) => food.category === category)
}

export function calculateTotalPrice(foodIds: number[]): number {
  return foodIds.reduce((total, id) => {
    const food = foods.find((f) => f.id === id)
    return food ? total + food.price : total
  }, 0)
}

export function getMostExpensiveFood(): Food {
  return foods.reduce((max, food) => (food.price > max.price ? food : max))
}

export interface Course {
  id: number
  title: string
  teacher: string
  students: number
  price?: number
}

export const courses: Course[] = [
  { id: 1, title: "React Asoslari", teacher: "Jasur Toshmatov", students: 245, price: 350000 },
  { id: 2, title: "TypeScript Pro", teacher: "Nodira Yusupova", students: 88, price: 420000 },
  { id: 3, title: "Python Basics", teacher: "Sardor Alimov", students: 312 },
  { id: 4, title: "UI/UX Design", teacher: "Malika Karimova", students: 176, price: 280000 },
  { id: 5, title: "Node.js Backend", teacher: "Jasur Toshmatov", students: 134 },
  { id: 6, title: "SQL va Databases", teacher: "Bobur Rahimov", students: 67, price: 195000 },
]

export function showCourses(): Course[] {
  return courses
}

export function findPopularCourses(): Course[] {
  return courses.filter((course) => course.students > 100)
}

export function calculateTotalStudents(): number {
  return courses.reduce((total, course) => total + course.students, 0)
}

export function findCourseByTeacher(teacher: string): Course[] {
  return courses.filter((course) => course.teacher === teacher)
}

export function getFreeCourses(): Course[] {
  return courses.filter((course) => course.price === undefined)
}

