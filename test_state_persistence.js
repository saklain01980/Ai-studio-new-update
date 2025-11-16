// Test script for state persistence functionality
// This script can be run in the browser console to test state persistence

console.log('Testing state persistence functionality...');

// Test 1: Check if running state is saved
async function testRunningState() {
    console.log('Test 1: Running state persistence');
    
    // Set running state
    await chrome.storage.local.set({ isRunning: true });
    console.log('Set isRunning to true');
    
    // Get running state
    const result = await chrome.storage.local.get(['isRunning']);
    console.log('Retrieved isRunning:', result.isRunning);
    
    if (result.isRunning === true) {
        console.log('✅ Test 1 passed: Running state is saved and retrieved');
    } else {
        console.log('❌ Test 1 failed: Running state not saved correctly');
    }
}

// Test 2: Check if collection state is saved
async function testCollectionState() {
    console.log('Test 2: Collection state persistence');
    
    // Set collection state
    const testState = {
        isCollecting: true,
        currentIndex: 5,
        totalCities: 100,
        currentCity: 'Test City',
        isLoopCollection: false,
        loopIteration: 0
    };
    
    await chrome.storage.local.set({ collectionState: testState });
    console.log('Set collectionState:', testState);
    
    // Get collection state
    const result = await chrome.storage.local.get(['collectionState']);
    console.log('Retrieved collectionState:', result.collectionState);
    
    if (result.collectionState && 
        result.collectionState.isCollecting === true &&
        result.collectionState.currentIndex === 5 &&
        result.collectionState.currentCity === 'Test City') {
        console.log('✅ Test 2 passed: Collection state is saved and retrieved');
    } else {
        console.log('❌ Test 2 failed: Collection state not saved correctly');
    }
}

// Test 3: Check if multi-tab state is saved
async function testMultiTabState() {
    console.log('Test 3: Multi-tab state persistence');
    
    // Set multi-tab state
    const testState = {
        isActive: true,
        totalTabs: 3,
        currentProcessingTab: 1,
        totalKeywords: 150,
        currentProgress: 50,
        startTime: new Date().toISOString()
    };
    
    await chrome.storage.local.set({ multiTabState: testState });
    console.log('Set multiTabState:', testState);
    
    // Get multi-tab state
    const result = await chrome.storage.local.get(['multiTabState']);
    console.log('Retrieved multiTabState:', result.multiTabState);
    
    if (result.multiTabState && 
        result.multiTabState.isActive === true &&
        result.multiTabState.totalTabs === 3 &&
        result.multiTabState.currentProcessingTab === 1) {
        console.log('✅ Test 3 passed: Multi-tab state is saved and retrieved');
    } else {
        console.log('❌ Test 3 failed: Multi-tab state not saved correctly');
    }
}

// Test 4: Check if progress data is saved
async function testProgressData() {
    console.log('Test 4: Progress data persistence');
    
    // Set progress data
    const testProgress = {
        current: 25,
        total: 100,
        currentCity: 'Progress City',
        isLoopCollection: false,
        loopIteration: 0
    };
    
    await chrome.storage.local.set({ progressData: testProgress });
    console.log('Set progressData:', testProgress);
    
    // Get progress data
    const result = await chrome.storage.local.get(['progressData']);
    console.log('Retrieved progressData:', result.progressData);
    
    if (result.progressData && 
        result.progressData.current === 25 &&
        result.progressData.total === 100 &&
        result.progressData.currentCity === 'Progress City') {
        console.log('✅ Test 4 passed: Progress data is saved and retrieved');
    } else {
        console.log('❌ Test 4 failed: Progress data not saved correctly');
    }
}

// Run all tests
async function runAllTests() {
    console.log('Running all state persistence tests...');
    
    await testRunningState();
    await testCollectionState();
    await testMultiTabState();
    await testProgressData();
    
    console.log('All tests completed!');
}

// Export functions for manual testing
window.testStatePersistence = {
    testRunningState,
    testCollectionState,
    testMultiTabState,
    testProgressData,
    runAllTests
};

console.log('State persistence test functions loaded. Use window.testStatePersistence.runAllTests() to run all tests.');
