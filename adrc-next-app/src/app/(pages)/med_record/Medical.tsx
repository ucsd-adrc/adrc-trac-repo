'use client'
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";

export function Medical({
    changeHandler
  }: {
    changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  }){
    return (
        <main className="sm:overflow-auto min-w-[640px]">
            <section className="mt-5 p-5">
                <h1>Problem List</h1>

                <div className="flex flex-wrap gap-10 p-10">

                    <div className="flex flex-col gap-5">

                        <div id="Condition" className="space-y-3">
                            <h2>Grouping #1</h2>
                            <div className="border border-blue-700 p-5 space-y-5">
                                <div className="flex flex-wrap gap-20">
                                    <h3>Condition</h3>
                                    <h3>Yes/No</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="heart-attack"
                                        labelPrompt="Heart Attack"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="heart-attack-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_heartattack_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                        />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="pacemaker"
                                        labelPrompt="Pacemaker"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="pacemaker-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_pacemaker_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="other-heart"
                                        labelPrompt="Other Heart Problems"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="other-heart-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_otherheart_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="stroke"
                                        labelPrompt="Stroke"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="stroke-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_stroke_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="hypertenstion"
                                        labelPrompt="Hypertension"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="hypertension-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_hypertension_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <Dropdown
                                    labelName="diabetes"
                                    labelPrompt="Diabetes Insulin Dep"
                                    labelStyles="w-[10rem]"
                                    className="flex gap-3 w-1/2"
                                />
                            </div>
                        </div>



                        <div id="Biomarker Contraindications" className="space-y-3">
                            <h2>Biomarker Contraindications</h2>

                            <div className="border border-blue-700 p-5 space-y-5">
                                <div className="flex flex-wrap gap-20">
                                    <h3>Conditions</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Memo</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="lpcontraindications"
                                        labelPrompt="LP Contraindications"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="lpcontraindications-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"lpcontraindications_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="mricontraindications"
                                        labelPrompt="MRI Contraindications"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="mricontraindications-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_pdmeds_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                            </div>
                        </div>

                    </div>





                    <div className="flex flex-col gap-5">

                        <div id="Treatments" className="space-y-3">
                            <h2>Treatments</h2>

                            <div className="border border-blue-700 p-5 space-y-5">
                                <div className="flex flex-wrap gap-20">
                                    <h3>Treatment</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Memo</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="admeds"
                                        labelPrompt="AD Meds"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="admeds-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_admeds_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="pdmeds"
                                        labelPrompt="PD Meds"
                                        labelStyles="w-[10rem]"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="pdmeds-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_pdmeds_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                            </div>
                        </div>


                        <div id="Fammily Hx" className="space-y-3">
                            <h2>Family Hx</h2>

                            <div className="border border-blue-700 p-5 space-y-5">
                                <Dropdown
                                        labelName="familypdmeds"
                                        labelPrompt="Family Hx of PD?"
                                        labelStyles="w-[10rem]"
                                        className="flex gap-3 w-3/5"
                                    />
                                <div className="flex flex-wrap gap-20 px-5">
                                    <h4>If Positive Fam Hx</h4>
                                    <h4>Relatives with PD</h4>
                                    <h4>Age Onset</h4>
                                </div>
                                <div className="flex flex-wrap gap-5 px-5">
                                    <Dropdown
                                        labelName="relative-pd-1"
                                        labelPrompt="Relative #1"
                                        labelStyles="w-[13rem]"
                                    />
                                    <Dropdown
                                        labelName="age-onset-1"
                                        labelPrompt=""
                                        labelStyles="w-[8rem]"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5 px-5">
                                    <Dropdown
                                        labelName="relative-pd-2"
                                        labelPrompt="Relative #2"
                                        labelStyles="w-[13rem]"
                                    />
                                    <Dropdown
                                        labelName="age-onset-2"
                                        labelPrompt=""
                                        labelStyles="w-[8rem]"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5 px-5">
                                    <Dropdown
                                        labelName="relative-pd-3"
                                        labelPrompt="Relative #3"
                                        labelStyles="w-[13rem]"
                                    />
                                    <Dropdown
                                        labelName="age-onset-3"
                                        labelPrompt=""
                                        labelStyles="w-[8rem]"
                                    />
                                </div>


                                <Dropdown
                                        labelName="familyadmeds"
                                        labelPrompt="Family Hx of AD?"
                                        labelStyles="w-[10rem]"
                                        className="flex gap-3 w-3/5"
                                    />
                                <div className="flex flex-wrap gap-20 px-5">
                                    <h4>If Positive Fam Hx</h4>
                                    <h4>Relatives with AD</h4>
                                    <h4>Age Onset</h4>
                                </div>
                                <div className="flex flex-wrap gap-5 px-5">
                                    <Dropdown
                                        labelName="relative-ad-1"
                                        labelPrompt="Relative #1"
                                        labelStyles="w-[13rem]"
                                    />
                                    <Dropdown
                                        labelName="age-onset-1"
                                        labelPrompt=""
                                        labelStyles="w-[8rem]"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5 px-5">
                                    <Dropdown
                                        labelName="relative-ad-2"
                                        labelPrompt="Relative #2"
                                        labelStyles="w-[13rem]"
                                    />
                                    <Dropdown
                                        labelName="age-onset-2"
                                        labelPrompt=""
                                        labelStyles="w-[8rem]"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5 px-5">
                                    <Dropdown
                                        labelName="relative-ad-3"
                                        labelPrompt="Relative #3"
                                        labelStyles="w-[13rem]"
                                    />
                                    <Dropdown
                                        labelName="age-onset-3"
                                        labelPrompt=""
                                        labelStyles="w-[8rem]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>  
                </div>
                <div id="Commnets" className="space-y-3 w-1/2">
                        <h2>All Other Med Hx Comments</h2>
                        <FormField
                            inputType="textarea"
                            labelName="comments-memo"
                            labelPrompt=""
                            labelStyles="w-[0rem]"
                            defaultValue={"ms_memo"}
                            onBlur={changeHandler}
                            onKeyDown={changeHandler}
                        />
                    </div>

            </section> 
        </main>
    );
}