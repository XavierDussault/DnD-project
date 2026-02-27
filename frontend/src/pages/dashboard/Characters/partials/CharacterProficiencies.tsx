export default function CharacterProficiencies(){
    return <div className=" ct-subsection ct-subsection--proficiency-groups">
              <section className="ct-proficiency-groups-box">
                <div className="absolute inset-0 overflow-hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 228 338"
                    className="ddbc-svg "
                  >
                    <polygon
                      fill="#FEFEFE"
                      points="8 336 221 336 221 2 8 2 8 336"
                    ></polygon>
                    <path
                      fill="#C53131"
                      d="M228,6.39V4.47h-6.14V0h-2.68s-1.06,1.54-3.91,1.54H12.73C9.88,1.54,8.82,0,8.82,0H6.14V4.47H0V6.39c2.53,0,2.67,4.14,2.67,4.14V324.91S2.53,329,0,329v2H6.14v7H8.82V3.31H219.18V334.69H8.82V338s1.06-1.54,3.91-1.54H215.27c2.84,0,3.9,1.52,3.91,1.54h2.68v-7H228v-2c-2.53,0-2.67-4.13-2.67-4.13V10.53S225.47,6.39,228,6.39ZM6.27,324.91H4.14V12.12H6.27Zm217.79.48h-2.12V12.61h2.12Z"
                    ></path>
                  </svg>
                </div>
                <div className="ct-proficiency-groups">
                  <div className="ct-proficiency-groups__group">
                    <div className="ct-proficiency-groups__group-label ">
                      Armor
                    </div>
                    <div className="ct-proficiency-groups__group-items ">
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Paladin"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Heavy Armor,{" "}
                        </span>
                      </span>
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Paladin"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Light Armor,{" "}
                        </span>
                      </span>
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Paladin"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Medium Armor,{" "}
                        </span>
                      </span>
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Paladin"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Shields
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="ct-proficiency-groups__group">
                    <div className="ct-proficiency-groups__group-label ">
                      Weapons
                    </div>
                    <div className="ct-proficiency-groups__group-items ">
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Paladin"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Martial Weapons,{" "}
                        </span>
                      </span>
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Paladin"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Simple Weapons
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="ct-proficiency-groups__group">
                    <div className="ct-proficiency-groups__group-label ">
                      Tools
                    </div>
                    <div className="ct-proficiency-groups__group-items ">
                      None
                    </div>
                  </div>
                  <div className="ct-proficiency-groups__group">
                    <div className="ct-proficiency-groups__group-label ">
                      Languages
                    </div>
                    <div className="ct-proficiency-groups__group-items ">
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Lightfoot Halfling"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Common,{" "}
                        </span>
                      </span>
                      <span
                        className="ddbc-tooltip "
                        data-tippy=""
                        data-original-title="Lightfoot Halfling"
                      >
                        <span className="ct-proficiency-groups__group-item ">
                          Halfling
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </section>
              <div className="ct-subsection__footer">
                <span
                  className="ddbc-tooltip  ddbc-manage-icon ddbc-manage-icon--edge-icon ddbc-manage-icon--interactive ddbc-tooltip--is-interactive"
                  data-tippy=""
                  data-original-title="Manage"
                >
                  <span className="ddbc-manage-icon__content">
                    Proficiencies &amp; Training
                  </span>
                  <span className="ddbc-manage-icon__icon "></span>
                </span>
              </div>
            </div>
}