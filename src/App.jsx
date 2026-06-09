import {
  foods,
  showFoods,
  findAvailableFoods,
  findFoodsByCategory,
  calculateTotalPrice,
  getMostExpensiveFood,
  courses,
  showCourses,
  findPopularCourses,
  calculateTotalStudents,
  findCourseByTeacher,
  getFreeCourses,
} from "./homework.ts"

function App() {
  const allFoods = showFoods()
  const availableFoods = findAvailableFoods()
  const milliyFoods = findFoodsByCategory("Milliy")
  const totalPrice = calculateTotalPrice([1, 2, 4])
  const mostExpensive = getMostExpensiveFood()

  const allCourses = showCourses()
  const popularCourses = findPopularCourses()
  const totalStudents = calculateTotalStudents()
  const jasurCourses = findCourseByTeacher("Jasur Toshmatov")
  const freeCourses = getFreeCourses()

  const sectionStyle = {
    marginBottom: 32,
    padding: "16px 20px",
    border: "1px solid #e0e0e0",
    borderRadius: 8,
    background: "#fafafa",
  }

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 14,
  }

  const thStyle = {
    background: "#f0f0f0",
    padding: "8px 12px",
    textAlign: "left",
    borderBottom: "2px solid #ddd",
  }

  const tdStyle = {
    padding: "7px 12px",
    borderBottom: "1px solid #eee",
  }

  const badgeStyle = (available) => ({
    display: "inline-block",
    padding: "2px 10px",
    borderRadius: 12,
    fontSize: 12,
    background: available ? "#e6f4ea" : "#fce8e6",
    color: available ? "#2e7d32" : "#c62828",
  })

  return (
    <div style={{ padding: 32, fontFamily: "Arial, sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 8 }}>TypeScript Homework Results</h1>
      <p style={{ color: "#666", marginBottom: 32 }}>Ovqat yetkazib berish & Online kurslar tizimi</p>

      <h2 style={{ marginBottom: 16, color: "#ffffff" }}>Vazifa 1 — Ovqat Yetkazib Berish Tizimi</h2>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: 12 }}>1. Barcha ovqatlar — showFoods()</h3>
        <table style={tableStyle}>
          <thead >
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Nomi</th>
              <th style={thStyle}>Kategoriya</th>
              <th style={thStyle}>Narxi</th>
              <th style={thStyle}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {allFoods.map((food) => (
              <tr key={food.id}>
                <td style={tdStyle}>{food.id}</td>
                <td style={tdStyle}>{food.name}</td>
                <td style={tdStyle}>{food.category}</td>
                <td style={tdStyle}>{food.price.toLocaleString()} so'm</td>
                <td style={tdStyle}>
                  <span style={badgeStyle(food.available)}>
                    {food.available ? "Mavjud" : "Yo'q"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: 12 }}>2. Mavjud ovqatlar — findAvailableFoods()</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Nomi</th>
              <th style={thStyle}>Kategoriya</th>
              <th style={thStyle}>Narxi</th>
            </tr>
          </thead>
          <tbody>
            {availableFoods.map((food) => (
              <tr key={food.id}>
                <td style={tdStyle}>{food.name}</td>
                <td style={tdStyle}>{food.category}</td>
                <td style={tdStyle}>{food.price.toLocaleString()} so'm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: 12 }}>3. Milliy kategoriya — findFoodsByCategory("Milliy")</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Nomi</th>
              <th style={thStyle}>Narxi</th>
              <th style={thStyle}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {milliyFoods.map((food) => (
              <tr key={food.id}>
                <td style={tdStyle}>{food.name}</td>
                <td style={tdStyle}>{food.price.toLocaleString()} so'm</td>
                <td style={tdStyle}>
                  <span style={badgeStyle(food.available)}>
                    {food.available ? "Mavjud" : "Yo'q"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <div style={{ ...sectionStyle, flex: 1, marginBottom: 0 }}>
          <h3 style={{ marginBottom: 8 }}>4. calculateTotalPrice([1, 2, 4])</h3>
          <p style={{ fontSize: 28, fontWeight: "bold", color: "#1565c0", margin: 0 }}>
            {totalPrice.toLocaleString()} so'm
          </p>
          <p style={{ color: "#666", fontSize: 13, marginTop: 4 }}>Osh + Shashlik + Pizza</p>
        </div>
        <div style={{ ...sectionStyle, flex: 1, marginBottom: 0 }}>
          <h3 style={{ marginBottom: 8 }}>5. getMostExpensiveFood()</h3>
          <p style={{ fontSize: 22, fontWeight: "bold", color: "#c62828", margin: 0 }}>
            {mostExpensive.name}
          </p>
          <p style={{ color: "#666", fontSize: 13, marginTop: 4 }}>
            {mostExpensive.price.toLocaleString()} so'm — {mostExpensive.category}
          </p>
        </div>
      </div>

      <h2 style={{ marginBottom: 16, marginTop: 40, color: "#1a1a1a" }}>Vazifa 2 — Online Kurslar Platformasi</h2>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: 12 }}>6. Barcha kurslar — showCourses()</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Kurs nomi</th>
              <th style={thStyle}>O'qituvchi</th>
              <th style={thStyle}>O'quvchilar</th>
              <th style={thStyle}>Narxi</th>
            </tr>
          </thead>
          <tbody>
            {allCourses.map((course) => (
              <tr key={course.id}>
                <td style={tdStyle}>{course.id}</td>
                <td style={tdStyle}>{course.title}</td>
                <td style={tdStyle}>{course.teacher}</td>
                <td style={tdStyle}>{course.students}</td>
                <td style={tdStyle}>
                  {course.price ? (
                    `${course.price.toLocaleString()} so'm`
                  ) : (
                    <span style={{ color: "#2e7d32", fontWeight: 500 }}>Bepul</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: 12 }}>7. Mashhur kurslar (100+ o'quvchi) — findPopularCourses()</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Kurs nomi</th>
              <th style={thStyle}>O'quvchilar</th>
              <th style={thStyle}>O'qituvchi</th>
            </tr>
          </thead>
          <tbody>
            {popularCourses.map((course) => (
              <tr key={course.id}>
                <td style={tdStyle}>{course.title}</td>
                <td style={tdStyle} style={{ fontWeight: "bold", color: "#1565c0" }}>{course.students}</td>
                <td style={tdStyle}>{course.teacher}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <div style={{ ...sectionStyle, flex: 1, marginBottom: 0 }}>
          <h3 style={{ marginBottom: 8 }}>8. calculateTotalStudents()</h3>
          <p style={{ fontSize: 28, fontWeight: "bold", color: "#1565c0", margin: 0 }}>
            {totalStudents}
          </p>
          <p style={{ color: "#666", fontSize: 13, marginTop: 4 }}>Jami o'quvchilar soni</p>
        </div>
        <div style={{ ...sectionStyle, flex: 1, marginBottom: 0 }}>
          <h3 style={{ marginBottom: 8 }}>10. Bepul kurslar — getFreeCourses()</h3>
          {freeCourses.map((course) => (
            <p key={course.id} style={{ margin: "4px 0", fontSize: 14 }}>
              • {course.title} ({course.students} o'quvchi)
            </p>
          ))}
        </div>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: 12 }}>9. findCourseByTeacher("Jasur Toshmatov")</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Kurs nomi</th>
              <th style={thStyle}>O'quvchilar</th>
              <th style={thStyle}>Narxi</th>
            </tr>
          </thead>
          <tbody>
            {jasurCourses.map((course) => (
              <tr key={course.id}>
                <td style={tdStyle}>{course.title}</td>
                <td style={tdStyle}>{course.students}</td>
                <td style={tdStyle}>
                  {course.price ? `${course.price.toLocaleString()} so'm` : "Bepul"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App

