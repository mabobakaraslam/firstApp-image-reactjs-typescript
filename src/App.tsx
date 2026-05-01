// File: App.tsx located in app-name/src/

export default function App() {
  return (
      <div>
          <div> {/*outer-container*/}
              <div style={{width:"107px", height:"142px", border:"1px solid black"}}> {/*image-container*/}
                  <img src="../src/assets/hero.png" alt="A sample Logo" style={{maxWidth:"100%", height:"auto"}} />
              </div>
          </div>
      </div>
  );
}