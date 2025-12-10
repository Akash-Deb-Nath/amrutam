import React from 'react';

const CommonlyAskedQuestions = () => {
    return (
        <div className="space-y-3">
            <h2 className="text-2xl font-semibold">Commonly Asked Questions</h2>
            <div className="collapse collapse-arrow bg-[#FFF7E2]">
                <input type="radio" name="my-accordion-2" defaultChecked />
                <div className="collapse-title font-semibold">Who should be using Amrutam Child Care Malt | Herbal Supplement for Child Care?</div>
                <div className="collapse-content text-sm">This product is ideal for growing babies and kids to nurture their health in a holistic manner</div>
            </div>
            <div className="collapse collapse-arrow bg-[#FFF7E2]">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">Why choose Amrutam Child Care Malt | Herbal Supplement for Child Care?</div>
                <div className="collapse-content text-sm">
                    Amrutam's Child Care Malt helps improve immunity and is useful in enhancing vitality and vigor in children.
                    This 100% natural Ayurvedic jam is extremely effective in fighting chronic diseases.
                    Giving your little one Amrutam's Child Care Malt daily will help them Improve their appetite and digestion.
                    It is useful in treating anemia, general debility and maintaining a healthy weight.
                    100% Natural and Ayurvedic
                    PETA certified cruelty-free
                    Hand-picked and ethically sourced ingredients
                    AYUSH certified and US FDA approved
                </div>
            </div>
        </div>
    );
};

export default CommonlyAskedQuestions;