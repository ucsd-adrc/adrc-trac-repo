'use client'
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { ENUM_COMBO_YES_NO_UNKNOWN_MED_HX, ENUM_COMBO_YES_NO_UNKNOWN } from "@/app/constants";


export function Medical({
    changeHandler
  }: {
    changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  }){

    const dropdownFields = [
        {
          labelName: "stroke",
          labelPrompt: "Stroke",
          defaultValue: "ms_stroke_memo"
        },
        {
          labelName: "cancer",
          labelPrompt: "Cancer",
          defaultValue: "ms_cancer_memo"
        },
        {
          labelName: "diabetes",
          labelPrompt: "Diabetes Insulin Dep",
          defaultValue: ""
        },
        {
          labelName: "head-injury",
          labelPrompt: "Head Injury",
          defaultValue: "ms_head-injury_memo"
        },
        {
          labelName: "psychiatric",
          labelPrompt: "Psychiatric Diagnosis",
          defaultValue: "ms_psychiatric_memo"
        },
        {
          labelName: "dementia",
          labelPrompt: "Dementia Diagnosis",
          defaultValue: "ms_dementia_memo"
        },
        {
          labelName: "mci",
          labelPrompt: "MCI Diagnosis",
          defaultValue: "ms_mci_memo"
        },
        // Add more dropdown fields here
      ];

    return (
        <main className="sm:overflow-auto min-w-[640px]">
            <section className="mt-5">
                <h1>Problem List</h1>

                <div className="flex flex-wrap gap-10 p-10">

                    {/* <div className="flex flex-col gap-5"> */}
                        <div id="Condition" className="space-y-5 flex-container">
                            <h2>Conditions</h2>
                            <div className="border border-blue-700 p-5 space-y-5">
                                <div className="flex flex-row gap-8">
                                    <h3 className="pr-20">Condition</h3>
                                    <h3>Yes/No</h3>
                                </div>

                                <div className="flex flex-col gap-5">
                                    {dropdownFields.map((field) => (
                                        <div key={field.labelName} className="flex flex-row gap-5">
                                        <Dropdown
                                            labelName={field.labelName}
                                            labelPrompt={field.labelPrompt}
                                            labelStyles="w-[12rem]"
                                            datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN_MED_HX)}
                                            defaultValue={"Unknown"}
                                            onChange={changeHandler}
                                            inputStyles="w-12 text-clip overflow-hidden"
                                        />
                                        {field.defaultValue !== "" ? (
                                            <FormField
                                            inputType="text"
                                            labelName={`${field.labelName}-memo`}
                                            labelPrompt=""
                                            labelStyles="w-[1rem]"
                                            defaultValue={field.defaultValue}
                                            onBlur={changeHandler}
                                            onKeyDown={changeHandler}
                                            />
                                        ) : null}
                                        </div>
                                    ))}       
                                </div>
                            </div> 
                        </div>


                        <div id="Treatments" className="space-y-5 flex-container w-1/2">
                            <h2>Treatments</h2>

                            <div className="border border-blue-700 p-5 space-y-5 h-5/6">
                                <div className="flex flex-row gap-8">
                                    <h3 className="pr-20">Treatment</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Details</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="disease-modify"
                                        labelPrompt="Disease Modifying"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={"Unknown"}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="disease-modify-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_disease-modify_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <h4>(i.e. Lecanemab, Donanemab) </h4>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="symptomatic"
                                        labelPrompt="Symptomatic"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={"Unknown"}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="symptomatic-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"ms_symptomatic_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <h4>(i.e. cholinesterase inhibitors, Exeioni, Aricept,...) </h4>
                            </div>
                        </div>
                    {/* </div> */}
                    {/* <div className="flex flex-col gap-5"> */}
                        <div id="Biomarker Contraindications" className="space-y-5 flex-container w-3/7">
                            <h2>Biomarker Contraindications</h2>

                            <div className="border border-blue-700 p-5 space-y-5 h-4/5">
                                <div className="flex flex-row gap-8">
                                    <h3 className="pr-20">Treatment</h3>
                                    <h3>Yes/No</h3>
                                    <h3>Details</h3>
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="lpcontraindications"
                                        labelPrompt="LP Contraindications"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={"Unknown"}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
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
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={"Unknown"}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="mricontraindications-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"mricontraindications_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                                <div className="flex flex-wrap gap-5">
                                    <Dropdown
                                        labelName="petcontraindications"
                                        labelPrompt="PET Contraindications"
                                        labelStyles="w-[12rem]"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={"Unknown"}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                    <FormField
                                        inputType="text"
                                        labelName="petcontraindications-memo"
                                        labelPrompt=""
                                        labelStyles="w-[1rem]"
                                        defaultValue={"petcontraindications_memo"}
                                        onBlur={changeHandler}
                                        onKeyDown={changeHandler}
                                    />
                                </div>
                            </div>
                        </div>


                        <div id="Fammily Hx" className="space-y-5 flex-container w-1/2">
                            <h2>Family Hx</h2>

                            <div className="border border-blue-700 p-5 space-y-5 h-4/5">
                                <Dropdown
                                        labelName="familypdmeds"
                                        labelPrompt="Family Hx of AD or Dementia?"
                                        labelStyles="w-[15rem]"
                                        className="flex gap-3 w-3/5"
                                        datalist={Object.values(ENUM_COMBO_YES_NO_UNKNOWN)}
                                        defaultValue={"Unknown"}
                                        onChange={changeHandler}
                                        inputStyles="w-12 text-clip overflow-hidden"
                                    />
                                <FormField
                                    inputType="text"
                                    labelName="familyhx-notes"
                                    labelPrompt="Family Hx Details:"
                                    labelStyles="w-[12rem]"
                                    defaultValue={""}
                                    onBlur={changeHandler}
                                    onKeyDown={changeHandler}
                                />
                            </div>
                        </div>
                    {/* </div>   */}
                </div>
            </section> 
        </main>
    );
}