#include <iostream>
#include <vector>
#include <queue>
#include <iomanip>
using namespace std;

struct Subject {
    string name;
    int daysLeft;
    int difficulty;
    int weightage;
    double suggestedHours;
    double priority;
};

struct ComparePriority {
    bool operator()(const Subject& a, const Subject& b) {
        return a.priority < b.priority;
    }
};

double calculatePriority(Subject &s) {
    s.suggestedHours = (s.weightage * s.difficulty) / (s.daysLeft + 1);
    return (s.weightage * 2.0 + s.difficulty * 1.5) / (s.daysLeft + 1);
}

int main() {
    cout << "==============================\n";
    cout << "📘 Smart Exam Revision Scheduler (DSA Project)\n";
    cout << "==============================\n\n";

    int n;
    cout << "Enter number of subjects: ";
    cin >> n;

    vector<Subject> subjects(n);
    for (int i = 0; i < n; i++) {
        cout << "\nEnter details for Subject " << i + 1 << ":\n";
        cout << "Name: ";
        cin >> ws;
        getline(cin, subjects[i].name);
        cout << "Days left for exam: ";
        cin >> subjects[i].daysLeft;
        cout << "Difficulty (1-5): ";
        cin >> subjects[i].difficulty;
        cout << "Weightage (out of 100): ";
        cin >> subjects[i].weightage;

        subjects[i].priority = calculatePriority(subjects[i]);
    }

    priority_queue<Subject, vector<Subject>, ComparePriority> pq;
    for (auto& s : subjects) pq.push(s);

    cout << "\n📅 Recommended Revision Order (High → Low Priority):\n";
    cout << "----------------------------------------------------\n";
    cout << left << setw(20) << "Subject"
         << setw(12) << "DaysLeft"
         << setw(12) << "Weightage"
         << setw(12) << "Difficulty"
         << setw(18) << "SuggestedHours"
         << setw(10) << "Priority" << endl;
    cout << "----------------------------------------------------\n";

    double totalHours = 0;
    int order = 1;
    while (!pq.empty()) {
        Subject top = pq.top();
        pq.pop();
        cout << order++ << ". "
             << left << setw(18) << top.name
             << setw(10) << top.daysLeft
             << setw(12) << top.weightage
             << setw(12) << top.difficulty
             << setw(18) << fixed << setprecision(2) << top.suggestedHours
             << top.priority << endl;
        totalHours += top.suggestedHours;
    }

    cout << "----------------------------------------------------\n";
    cout << "Total Suggested Study Hours: " << totalHours << " hours\n";
    cout << "----------------------------------------------------\n";
    cout << "💡 Tip: Focus more on subjects with higher suggested hours!\n";

    return 0;
}
