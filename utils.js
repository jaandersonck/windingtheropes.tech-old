// COBALT UTILITIES
// 2022 JACK ANDERSON, WINDINGTHEROPES

// THESE UTILITIES ARE BUILT TO HELP STREAMLINE CERTAIN TASKS

module.exports.getDateString = (d) => {
    let months = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec'
    ]
    // yyyy-mm-dd
    const DATE = d.toISOString().split('T')[0].split('-');
    
    const month = DATE[1] // returns the actual month number, not the index
    const day = DATE[2]
    const year = DATE[0]

    // since this is the actual month number and not the index we need to subtract 1 to make it the index (since there's no month 0)
    return `${months[parseInt(month)-1]} ${day} ${year}`
}

module.exports.filterComments = (t) => {
    const newLines = []
    for(const line of t.split('\n'))
    {
        if(line.trim().startsWith("//")) continue
        newLines.push(line)
    }
    return newLines.join('\n')
}